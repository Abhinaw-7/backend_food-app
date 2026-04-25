// const { log } = require("console")
// const fs=require("fs")
// fs.writeFileSync("data.txt","hello Abhinaw!\n")
// fs.appendFileSync("data.txt","how are you")

// const data = fs.readFileSync("data.txt","latin1")
// console.log(data);


// Creating a simple https server
// const { log } = require("console");
// const https = require("http")

// const server=https.createServer((req,res)=>{
//     res.end("hello from yhe server !")
// });
// server.listen(3000,()=>{
//     console.log("server is runnig at port 3000");
    
// })

// by using expresss 

const express = require("express");
const app =express();


app.use(express.json());

app.get("/",(req,res)=>{
    res.send("hii bro go deep understand things better")
})

app.get("/users",(req,res)=>{
    res.send("all users data");
});
app.use((req,res)=>{
    console.log("middleware running :",req.method,req.url);
    next();
    
})
app.use((err,req,res,next)=>{
    console.error(err.message);
    res.status(500).send('something is broken')
})
app.post("/user",(req,res)=>{
    res.send("user created")
    console.log("user created")
})
app.put("/users/:id",(req,res)=>{
    res.send(`user${req.params.id} updated`)
});
app.delete("/users/:id",
(req,res)=>{
res.send(`user${req.params.id} deleted`)
})

app.listen(3000,()=>{
    console.log("port is running at 3000");
    
})