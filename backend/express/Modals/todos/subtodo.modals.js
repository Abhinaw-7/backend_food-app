import mongoose from 'mongoose'


const subtodoSchema=new mongoose.Schema({
    content:{
        type:string,
        required:true
    },
    complete:{
        type:Boolean,
        default:false
    },
    createdBy:{
        type:mongoose.Schema.type.ObjectId,
        ref:'user'
    }
})
export const subtodo = mongoose.model("subtodo",subtodoSchema)