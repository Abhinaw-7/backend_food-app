const express =require('express')

const app=express()

app.get('/',(req,res)=>{
    return res.send("hello from the server")
})
app.get('/about',(req,res)=>{
    res.send("hello from about page")
})

app.listen(8000,()=>{
    console.log("server is running on port number 8000");
}) 