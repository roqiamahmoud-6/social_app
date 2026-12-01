import dbReposatory from "../../db/reposatories/db.reposatory.js";
import { postModel } from "../../db/models/post/post.model.js";
export default class postrepo extends dbReposatory {
    model;
    constructor(model = postModel) {
        super(model);
        this.model = model;
    }
}
//# sourceMappingURL=post.repo.js.map