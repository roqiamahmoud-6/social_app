import { Model } from "mongoose";
import dbReposatory from "../../db/reposatories/db.reposatory.js";
import { Icomment } from "../../db/models/comments/comment.model.js";
export default class commentrepo extends dbReposatory<Icomment> {
    readonly model: Model<Icomment>;
    constructor(model?: Model<Icomment>);
}
//# sourceMappingURL=comments.repo.d.ts.map