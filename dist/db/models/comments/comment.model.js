import mongoose, { Types } from "mongoose";
const commentSchema = new mongoose.Schema({
    content: {
        type: String,
        required: function () {
            return !this?.attachments?.length;
        }
    },
    attachments: [String],
    createdBy: { type: Types.ObjectId, ref: "user", required: true },
    postId: { type: Types.ObjectId, ref: "post", required: true }
}, {
    timestamps: true,
    strictQuery: true
});
export const commentModel = mongoose.models.comment || mongoose.model("comment", commentSchema);
//# sourceMappingURL=comment.model.js.map