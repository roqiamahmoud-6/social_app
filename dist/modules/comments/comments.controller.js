import { Router } from "express";
import cs from "./comments.service.js";
import { validation } from "../../common/middleware/validation.js";
import { createcomment, deleteComment, GetPostComments, getSingleComment, updateComment } from "./comments.validation.js";
import { authntication } from "../../common/middleware/authentication.js";
import { multerCloud } from "../../common/middleware/multer.cloud.js";
const commentRouter = Router();
commentRouter.post("/createcomment/:postId", multerCloud({}).array("attachments"), authntication, validation(createcomment), cs.createcomment);
commentRouter.get("/GetPostComments/:postId", authntication, validation(GetPostComments), cs.getPostComments);
commentRouter.get("/getSingleComment/:postId/:commentId", authntication, validation(getSingleComment), cs.getSingleComment);
commentRouter.patch("/updateComment/:postId/:commentId", multerCloud({}).array("attachments"), authntication, validation(updateComment), cs.updateComment);
commentRouter.delete("/deleteComment/:postId/:commentId", authntication, validation(deleteComment), cs.deleteComment);
//# sourceMappingURL=comments.controller.js.map