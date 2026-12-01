import * as z from "zod";
import { AllowEnum, AvailabilityEnum } from "../../common/utilis/enum.js";
export declare const createPostSchema: {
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
        allowComment: z.ZodDefault<z.ZodEnum<typeof AllowEnum>>;
        availability: z.ZodDefault<z.ZodEnum<typeof AvailabilityEnum>>;
        tags: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strict>;
};
export declare const updatePost: {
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
        allowComment: z.ZodDefault<z.ZodEnum<typeof AllowEnum>>;
        availability: z.ZodDefault<z.ZodEnum<typeof AvailabilityEnum>>;
        tags: z.ZodOptional<z.ZodArray<z.ZodString>>;
        removeTags: z.ZodOptional<z.ZodArray<z.ZodString>>;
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
    }, z.core.$strict>;
};
export declare const getonePost: {
    params: z.ZodObject<{
        postId: z.ZodString;
    }, z.core.$strict>;
};
export declare const deletePost: {
    params: z.ZodObject<{
        postId: z.ZodString;
    }, z.core.$strict>;
};
export declare const getPosts: {
    query: z.ZodObject<{
        page: z.ZodOptional<z.ZodNumber>;
        limit: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>;
};
export declare const likePost: {
    params: z.ZodObject<{
        postId: z.ZodString;
    }, z.core.$strict>;
    query: z.ZodObject<{
        flag: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
};
//# sourceMappingURL=post.validation.d.ts.map