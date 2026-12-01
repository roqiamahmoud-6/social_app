import mongoose, { Types } from "mongoose";
export interface Icomment {
    content: string;
    attachments: string[];
    createdBy: Types.ObjectId;
    postId: Types.ObjectId;
}
export declare const commentModel: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<Icomment, {}, {}, {}, mongoose.Document<unknown, {}, Icomment, {}, mongoose.DefaultSchemaOptions> & Icomment & {
    _id: Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, Icomment & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
//# sourceMappingURL=comment.model.d.ts.map