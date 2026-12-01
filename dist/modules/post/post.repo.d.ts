import { Model } from "mongoose";
import dbReposatory from "../../db/reposatories/db.reposatory.js";
import { Ipost } from "../../db/models/post/post.model.js";
export default class postrepo extends dbReposatory<Ipost> {
    readonly model: Model<Ipost>;
    constructor(model?: Model<Ipost>);
}
//# sourceMappingURL=post.repo.d.ts.map