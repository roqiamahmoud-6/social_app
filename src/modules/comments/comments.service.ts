import { NextFunction, Request, Response } from "express"
import userRepo from "../relation/relation.repo.js"
import jwt from "jsonwebtoken"
import { secret_key } from "../../config/env.servie.js"
import authrepo from "../auth/auth.repo.js"
import AppError from "../../common/utilis/globalErrorHandling.js"
import { Iuserr } from "../../db/models/users/user.mode.js"
import { Encrypt } from "../../db/security/encryption.js"
import { AllowEnum, AvailabilityEnum, gender, privacy } from "../../common/utilis/enum.js"
import { HydratedDocument, Types } from "mongoose"
import relationRepo from "../relation/relation.repo.js"
import {randomUUID} from "crypto"
import { successResponse } from "../../common/utilis/successREsponce.js"

import { s3service } from "../../common/service/s3.service.js"
import  redisService  from "../../db/connection/connectionRedis.js"
import notificationService from "../../common/service/notification.service.js"
import { Ipost } from "../../db/models/post/post.model.js"
import commentrepo from "./comments.repo.js"
import postrepo from "../post/post.repo.js"


const db =new authrepo 
const relation = new relationRepo
const posts = new postrepo
const comments = new commentrepo


class commentService{
    private s3servic=new s3service
    constructor(){}

createcomment=successResponse(async (req:Request,res:Response,next:NextFunction)=>{
        try{
        const { postId } = req.params;
        const { content } = req.body;

        const post = await posts.findbyid({
            id: postId
        });

        if (!post) {
            throw new AppError("post not exist");
        }

        if (post.allowComment === AllowEnum.deny) {
            throw new AppError("comments are not allowed on this post");
        }
         let keys: string[] = [];

        if (req.files?.length) {
             keys = await this.s3servic.uploadFiles({
              files: req.files as Express.Multer.File[],
                path: `users/${req.user._id}/comments for /${postId}`,
         }) as string[];

        const comment = await comments.create({
            data: {
                content,
                attachments:keys ,
                createdBy: req.user._id,
                postId: post._id
            }
        });

        return {
            data: comment
        }
    }
        }catch(err){
            const error =err as AppError
            res.status(400).json({message:error.message, stack:error.stack})
        }


})
getPostComments = successResponse(
    async (req: Request, res: Response, next: NextFunction) => {

        const { postId } = req.params;
        const { page, limit } = req.query;

        const post = await posts.findbyid({
            id: postId
        });

        if (!post) {
            throw new AppError("post not exist");
        }

        if (post.allowComment === AllowEnum.deny) {
            throw new AppError("comments are not allowed on this post");
        }

        const result = await comments.paginate({
            page: Number(page) || 1,
            limit: Number(limit) || 2,
            search: {
                postId: post._id
            },
            sort: { createdAt: -1 }
        });

        if (!result.data.length) {
            return {
                message: "No comments yet, be the first to comment",
                meta: result.meta,
                data: []
            };
        }

        return {
            data: result.data,
            meta: result.meta
        };
})
getSingleComment = successResponse(
    async (req: Request, res: Response, next: NextFunction) => {

        const { postId, commentId } = req.params;

        const post = await posts.findbyid({
            id: postId
        });

        if (!post) {
            throw new AppError("post not exist");
        }

        const comment = await db.find({
            condition: {
                _id: commentId,
                postId: post._id
            }
        });

        if (!comment) {
            throw new AppError("comment not exist");
        }

        return {
            data: comment
        };
})
updateComment = successResponse(async (req: Request, res: Response, next: NextFunction) => {

    const { content, removeFiles } = req.body;
    const { postId, commentId } = req.params;

    const comment: any = await db.find({
        condition: {
            _id: commentId,
            postId,
            createdBy: req.user._id
        }
    });

    if (!comment) {
        throw new AppError("comment not found or notAuthorized", 400);
    }

    if (removeFiles?.length) {

        const invalidFiles = removeFiles.filter((file: string) => {
            return !comment.attachments.includes(file);
        });

        if (invalidFiles.length) {
            throw new AppError("some files do not exist in this comment", 400);
        }

        await this.s3servic.deleteFiles(removeFiles);

        comment.attachments = comment.attachments.filter((key: string) => {
            return !removeFiles.includes(key);
        });
    }

    if (content != undefined) {
        comment.content = content;
    }

    if (req.files?.length) {

        const folderId = randomUUID();

        const keys = await this.s3servic.uploadFiles({
            files: req.files as Express.Multer.File[],
            path: `users/${req.user._id}/comments/${folderId}`
        }) as string[];

        comment.attachments.push(...keys);
    }

    await comment.save();

    return {
        data: comment
    };
})
deleteComment = successResponse(async (req: Request, res: Response, next: NextFunction) => {

    const { postId, commentId } = req.params;

    const comment: any = await db.find({
        condition: {
            _id: commentId,
            postId
        }
    });

    if (!comment) {
        throw new AppError("comment not exist", 400);
    }

    const post: any = await posts.findbyid({ id: postId });

    if (!post) {
        throw new AppError("post not exist", 400);
    }

    if (
        comment.createdBy.toString() !== req.user._id.toString() ||post.createdBy.toString() !== req.user._id.toString()
    ) {
        throw new AppError("you are not allowed to delete this comment", 403);
    }

    await db.deleteone({
        data: {
            _id: commentId
        }
    });

    return {
        message: "comment deleted successfully"
    };
})
    
}

export default new commentService()
