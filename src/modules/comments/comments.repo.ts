import { Model } from "mongoose";
import dbReposatory from "../../db/reposatories/db.reposatory.js";
import { commentModel, Icomment } from "../../db/models/comments/comment.model.js";

export default class commentrepo extends  dbReposatory<Icomment>{
    constructor(public readonly model:Model<Icomment>=commentModel){
         super(model)
    }
}