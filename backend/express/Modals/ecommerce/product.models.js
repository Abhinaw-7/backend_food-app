import { category } from "./category.models"
import mongoose from mongoose
 
const orderIdSchemas =new mongoose.schemas({
    productID:{
        type:mongoose.schemas.Types.ObjectId,
        ref:"product"
    },
    qunatity:{
        type:Number,
        default:0
    }
})
const productSchemas= new mongoose.schemas({
    description:{
        type:String,
        required:true
    },
    name:{
        type:String,
        required:true,
    },
    productImage:{
        type:string
    },
    price:{
        type:Number,
        default:0
    },
    stock:{
        type:Number,
        default:0
    },
    category:{
        type:mongoose.schemas.types.ObjectId,
        ref:"category"
    },
    owner:{
        type:mongoose.schemas.types.ObjectId,
        ref:"user"
    },
    orderItems:{
        type:[orderIdSchemas]
    },
    address:{
        type:String,
        required:true
    }
},{timestamps:"true"})

export const product = mongoose.model("product",productSchemas)