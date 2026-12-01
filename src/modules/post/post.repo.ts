import { Model } from "mongoose";
import dbReposatory from "../../db/reposatories/db.reposatory.js";
import { Ipost, postModel } from "../../db/models/post/post.model.js";

export default class postrepo extends  dbReposatory<Ipost>{
    constructor(public readonly model:Model<Ipost>=postModel){
         super(model)
    }
}