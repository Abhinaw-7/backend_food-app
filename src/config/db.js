const mongoose = require("mongoose")

const connectDB= async()=>{
    try{
        const connect = await mongoose.connect(process.env.MONGO_URI)
        console.log("mongoDB connected ",connect.connection.host);
     } catch(error){
            console.log(error.message)
            process.exit(1) //it stop the server basically when it gets failed
        }
        
    }
module.exports= connectDB