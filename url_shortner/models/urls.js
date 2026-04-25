const mongoose = require("mongoose");
const { redirect } = require("react-router-dom");

const urlSchemas = new mongoose.Schema({
  shortId: {
    type: String,
    required: true,
    unique: true,
  },
  redirectURL:{
    type:String,
    required:true,
  },
  visitHistory:[{timestamp:{type:Number}}]
},
{timestamp:true}
);

const URL =mongoose.model("url",urlSchemas )
module.exports=URL;