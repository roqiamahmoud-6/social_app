import * as z from "zod";
export declare const createcomment: {
    body: z.ZodObject<{
        content: z.ZodOptional<z.ZodString>;
        attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
            fieldname: z.ZodString;
            originalname: z.ZodString;
            encoding: z.ZodString;
            mimetype: z.ZodString;
            destination: z.ZodOptional<z.ZodString>;
            filename: z.ZodOptional<z.ZodString>;
            path: z.ZodOptional<z.ZodString>;
            size: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>>;
    }, z.core.$strict>;
    params: z.ZodObject<{
        postId: z.ZodString;
    }, z.core.$strict>;
};
export declare const GetPostComments: {
    query: z.ZodObject<{
        page: z.ZodOptional<z.ZodNumber>;
        limit: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>;
    params: z.ZodObject<{
        postId: z.ZodString;
    }, z.core.$strict>;
};
export declare const getSingleComment: {
    params: z.ZodObject<{
        postId: z.ZodString;
        commentId: z.ZodString;
    }, z.core.$strict>;
};
export declare const updateComment: {
    body: z.ZodObject<{
        content: z.ZodOptional<z.ZodString>;
        removeFiles: z.ZodOptional<z.ZodArray<z.ZodObject<{
            fieldname: z.ZodString;
            originalname: z.ZodString;
            encoding: z.ZodString;
            mimetype: z.ZodString;
            destination: z.ZodOptional<z.ZodString>;
            filename: z.ZodOptional<z.ZodString>;
            path: z.ZodOptional<z.ZodString>;
            size: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>>;
    }, z.core.$strict>;
    params: z.ZodObject<{
        postId: z.ZodString;
        commentId: z.ZodString;
    }, z.core.$strict>;
};
export declare const deleteComment: {
    params: z.ZodObject<{
        postId: z.ZodString;
        commentId: z.ZodString;
    }, z.core.$strict>;
};
//# sourceMappingURL=comments.validation.d.ts.map