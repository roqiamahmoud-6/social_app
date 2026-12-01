import dbReposatory from "../../db/reposatories/db.reposatory.js";
import { commentModel } from "../../db/models/comments/comment.model.js";
export default class commentrepo extends dbReposatory {
    model;
    constructor(model = commentModel) {
        super(model);
        this.model = model;
    }
}
//# sourceMappingURL=comments.repo.js.map