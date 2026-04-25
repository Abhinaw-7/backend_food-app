import mongoose, { mongo } from "mongoose";
const todoSchemas= new mongoose.Schema({
    content:{
        type:String,
        required:true
    },
    complete:{
        type:Boolean,
        default:false
    },
    createdBy:{
        type:mongoose.Schema.type.ObjectId,
        ref:"user"
    }
});

export const todo=mongoose.model("todo",todoSchemas)