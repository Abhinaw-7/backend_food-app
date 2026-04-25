const express = require("express");
const app =express();

app.get("/",(req,res)=>{
    res.send("hii bro go deep understand things better")
})

app.listen(3000,()=>{
    console.log("port is running at 3000");
    
})