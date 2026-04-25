import mongoose from 'mongoose'

const patientsSchemas= mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    patientID:{
        type:Number,
        required:true
    },
    disease:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        required:true
    },
    bloodGroup:{
        type:String,
        required:true
    }

})

export const patient=mongoose.model("patient",patientsSchemas)