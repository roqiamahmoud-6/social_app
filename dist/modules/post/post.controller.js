import { Router } from "express";
import ps from "./post.service.js";
import { validation } from "../../common/middleware/validation.js";
import { createPostSchema, deletePost, getonePost, getPosts, likePost, updatePost } from "./post.validation.js";
import { authntication } from "../../common/middleware/authentication.js";
import { multerCloud } from "../../common/middleware/multer.cloud.js";
const postRouter = Router();
postRouter.post("/createPost", multerCloud({}).array("attachments"), validation(createPostSchema), authntication, ps.createPost);
postRouter.patch("/updatePost/:postId", validation(updatePost), authntication, ps.updatePost);
postRouter.get("/getPosts", validation(getPosts), authntication, ps.getPosts);
postRouter.post("/likePost", validation(likePost), ps.likePost);
postRouter.get("/getonePost/:postId", validation(getonePost), authntication, ps.getonePost);
postRouter.delete("/deletepost/:postId", validation(deletePost), authntication, ps.deletePost);
//# sourceMappingURL=post.controller.js.map