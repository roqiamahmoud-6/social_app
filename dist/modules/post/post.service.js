import authrepo from "../auth/auth.repo.js";
import AppError from "../../common/utilis/globalErrorHandling.js";
import { AvailabilityEnum } from "../../common/utilis/enum.js";
import { Types } from "mongoose";
import relationRepo from "../relation/relation.repo.js";
import { randomUUID } from "crypto";
import { successResponse } from "../../common/utilis/successREsponce.js";
import postrepo from "./post.repo.js";
import { s3service } from "../../common/service/s3.service.js";
import redisService from "../../db/connection/connectionRedis.js";
import notificationService from "../../common/service/notification.service.js";
const db = new authrepo;
const relation = new relationRepo;
const posts = new postrepo;
class postService {
    s3servic = new s3service;
    constructor() { }
    createPost = successResponse(async (req, res, next) => {
        try {
            const { availability, allowComment, tags, attachments, content } = req.body;
            const folderId = randomUUID();
            let keys = [];
            if (req.files?.length) {
                keys = await this.s3servic.uploadFiles({
                    files: req.files,
                    path: `users/${req.user._id}/posts/${folderId}`,
                });
            }
            let fcmTokens = [];
            let mentions = [];
            if (tags?.length) {
                const users = await db.find({
                    condition: {
                        _id: { $in: tags },
                    },
                });
                if (users.length != tags.length) {
                    throw new AppError("some of id tags not exist");
                }
                for (const user of users) {
                    if (user._id == req.user._id) {
                        throw new AppError("you can not tag to your self");
                    }
                    const tokens = await redisService.getFCMs(user._id);
                    fcmTokens.push(...tokens);
                    mentions.push(user._id);
                }
            }
            const post = await posts.create({
                data: {
                    content,
                    attachments,
                    tags,
                    allowComment,
                    availability,
                    createdBy: req.user._id,
                    folderId
                }
            });
            return {
                message: "post created"
            };
        }
        catch (err) {
            const error = err;
            res.status(400).json({ message: error.message, stack: error.stack });
        }
    });
    updatePost = successResponse(async (req, res, next) => {
        const { content, allowComment, tags, availability, removeTags, removeFiles } = req.body;
        const { postId } = req.params;
        const post = await posts.find({
            condition: {
                _id: postId,
                createdBy: req.user._id
            }
        });
        if (!post) {
            throw new AppError("post not found or notAuthorized", 400);
        }
        if (removeFiles?.length) {
            const invalidFiles = removeFiles.filter((file) => {
                return !post.attachments.includes(file);
            });
            if (invalidFiles.length) {
                throw new AppError("some files do not exist in this post", 400);
            }
            await this.s3servic.deleteFiles(removeFiles);
            post.attachments = post.attachments.filter((key) => {
                return !removeFiles.includes(key);
            });
        }
        const updatedTags = new Set(post.tags.map((id) => id.toString()));
        if (removeTags?.length) {
            removeTags.forEach((id) => {
                if (!updatedTags.has(id.toString())) {
                    throw new AppError("tag does not exist in this post", 400);
                }
                updatedTags.delete(id.toString());
            });
        }
        let fcmTokens = [];
        if (tags?.length) {
            const users = await db.find({
                condition: {
                    _id: { $in: tags }
                }
            });
            if (users.length !== new Set(tags.map((id) => id.toString())).size) {
                throw new AppError("some of tag IDs do not exist", 400);
            }
            for (const user of users) {
                if (user._id.toString() === req.user._id.toString()) {
                    throw new AppError("you can not tag yourself", 400);
                }
                const userId = user._id.toString();
                updatedTags.add(userId);
                if (!post.tags.some((id) => id.toString() === userId)) {
                    const tokens = await redisService.getFCMs(user._id);
                    fcmTokens.push(...tokens);
                }
            }
        }
        post.tags = [...updatedTags].map((id) => new Types.ObjectId(id));
        if (availability != undefined)
            post.availability = availability;
        if (allowComment != undefined)
            post.allowComment = allowComment;
        if (content != undefined)
            post.content = content;
        if (req.files?.length) {
            const folderId = randomUUID();
            const keys = await this.s3servic.uploadFiles({
                files: req.files,
                path: `users/${req.user._id}/posts/${folderId}`
            });
            post.attachments.push(...keys);
        }
        await post.save();
        if (fcmTokens.length) {
            await notificationService.sendNotifications({
                tokens: [...new Set(fcmTokens)],
                data: {
                    title: "you have new tag on post",
                    body: "new mention"
                }
            });
        }
        return {
            data: post
        };
    });
    getPosts = successResponse(async (req, res, next) => {
        let { page = 1, limit = 2 } = req.query;
        const { data, meta } = await db.paginate({
            limit: Number(limit) || 1,
            page: Number(page) || 1,
            search: {
                $or: [
                    { availability: AvailabilityEnum.public },
                    { availability: AvailabilityEnum.onlyMe, createdBy: req.user._id },
                    { availability: AvailabilityEnum.friends, createdBy: { $in: [...(req.user.friends || []), req.user._id] } },
                    { tags: { $in: [req.user._id] } }
                ]
            }
        });
        return {
            meta,
            data,
            statusCode: 200
        };
    });
    likePost = successResponse(async (req, res, next) => {
        const { postId } = req.params;
        const { flag } = req.query;
        let updateQuery = {
            $addToSet: { likes: req.user._id }
        };
        if (flag == "disLike") {
            updateQuery = {
                $pull: { likes: req.user._id }
            };
        }
        const post = await db.findoneAndUPDATe({
            data: {
                _id: postId,
                $or: [
                    { availability: AvailabilityEnum.public },
                    { availability: AvailabilityEnum.onlyMe, createdBy: req.user._id },
                    { availability: AvailabilityEnum.friends, createdBy: { $in: [...(req.user.friends || []), req.user._id] } },
                    { tags: { $in: [req.user._id] } }
                ]
            },
            updateData: updateQuery
        });
        return {
            data: post,
            statusCode: 200
        };
    });
    getonePost = successResponse(async (req, res, next) => {
        const { postId } = req.params;
        const post = await posts.findbyid({
            id: postId
        });
        if (!post) {
            throw new AppError("post not exist");
        }
        if (post.availability === AvailabilityEnum.onlyMe) {
            if (post.createdBy.toString() !== req.user._id.toString()) {
                throw new AppError("post not avalible for youonly for ownner");
            }
        }
        if (post.availability === AvailabilityEnum.friends) {
            const relationExist = await relation.find({
                condition: {
                    follower: req.user._id,
                    following: post.createdBy
                }
            });
            if (!relationExist) {
                throw new AppError("post not avalible for you only for friends");
            }
        }
        return {
            data: post,
            statusCode: 200
        };
    });
    deletePost = successResponse(async (req, res, next) => {
        const { postId } = req.params;
        const post = await posts.findbyid({
            id: postId
        });
        if (!post) {
            throw new AppError("post not exist");
        }
        if (post.createdBy.toString() !== req.user._id.toString()) {
            throw new AppError("you are not allowed to delete this post");
        }
        await posts.deleteone({
            data: {
                _id: postId
            }
        });
        return {
            message: "post deleted successfully"
        };
    });
}
export default new postService();
//# sourceMappingURL=post.service.js.map