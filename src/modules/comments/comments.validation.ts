import * as z from "zod";
import { AllowEnum, AvailabilityEnum } from "../../common/utilis/enum.js";
import { generalRules } from "../../common/utilis/generalRules.js";

export const createcomment = {
    body: z.strictObject({
        content: z.string().min(1).trim().optional(),
        attachments: z.array(generalRules.file).optional(),

    }).superRefine((args, ctx) => {
        if (!args.content && !args.attachments?.length) {
            ctx.addIssue({
                code: "custom",
                message: "content is required",
                origin: ["content"]
            })
        }
    }),
     params:z.strictObject({
            postId:generalRules.id
        })

}
export const GetPostComments = {
   
    query:z.object({
           page:z.number().optional(),
            limit:z.number().optional()
        }),
     params:z.strictObject({
            postId:generalRules.id
        })

}
export const getSingleComment = {

     params:z.strictObject({
            postId:generalRules.id,
            commentId:generalRules.id
        })

}
export const updateComment = {
    body: z.strictObject({
        content: z.string().min(1).trim().optional(),
        removeFiles: z.array(generalRules.file).optional()
        
    }),
    params:z.strictObject({
        postId:generalRules.id,
        commentId:generalRules.id
    })
    
}

export const deleteComment = {

     params:z.strictObject({
            postId:generalRules.id,
            commentId:generalRules.id
        })

}