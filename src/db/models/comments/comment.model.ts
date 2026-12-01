import mongoose, { HydratedDocument, Types } from "mongoose";

export interface Icomment {
    content: string,
    attachments: string[],
    createdBy: Types.ObjectId,
    postId: Types.ObjectId
}

const commentSchema = new mongoose.Schema<Icomment>({
    content: {
        type: String,
        required: function (this: Icomment) {
            return !this?.attachments?.length
        }
    },
    attachments: [String],
    createdBy: { type: Types.ObjectId, ref: "user", required: true },
    postId: { type: Types.ObjectId, ref: "post", required: true }
}, {
    timestamps: true,
    strictQuery: true
})

export const commentModel = mongoose.models.comment || mongoose.model<Icomment>("comment", commentSchema)