import express from "express";
const app = express();

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.get("/about", (req, res) => {
  res.send("This is the about page");
});

app.get("/contact",(req,res)=>{
  res.send("hey welcome to contact page")
})

/* for dynamic routing {req.params}*/
app.get("/user/:id",(req,res)=>{
    res.send(`user id is ${req.params.id}`)
});

/* Query Parameters (req.query)
Used for filtering/searching. */
app.get("/search",(req,res)=>{
    const keyword=req.query.keyword;
    res.send(`you searched for ${keyword}`)
})

/* 5. POST Requests & req.body
For sending data to the server. */
app.use(express.json()); // middleware to parse JSON

app.post("/user", (req, res) => {
  const { name, age } = req.body;
  res.send(`User ${name} is ${age} years old`);
});

//put route
app.put("/user/:id", (req, res) => {
  res.send(`Updated user with ID ${req.params.id}`);
});
//Create a POST route that accepts an ID
app.post("/user/:id", (req, res) => {
  const { id } = req.params;
  const { name, age } = req.body;
  res.send(`Created user with ID ${id}, name ${name}, age ${age}`);
});


app.listen(3000, () => console.log("Server running on port 3000"));
