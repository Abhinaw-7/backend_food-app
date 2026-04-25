// const express = require("express");
// const fs = require("fs");
// const users = require("./MOCK_DATA.json"); // Make sure this file exists
// const app = express();
// const port = 8000;

// // Middleware to parse JSON request body
// app.use(express.json());
// app.use(express.urlencoded({extended:false}))
// // Route: Display all users as HTML
// app.get("/api/users/html", (req, res) => {
//   res.send("this is data for fun")
// });


// // Route: Get all users (JSON)
// app.get("/api/users", (req, res) => {
//     return res.json(users)
// });
// //Dynamic routing
// // app.get("/api/users/:id",(req,res)=>{
// //   const id=Number(req.params.id);
// //   const user=users.find((user)=>user.id==id)
// //   return res.json(user);
// // });
// // app.post("/api/users",(req,res)=>{
// //   // create a new user
// //   return res.json({status:pending})
// // })
// // app.patch("/api/users/:id",(req,res)=>{
// //   // edit a new user with id
// //   return res.json({status:pending})
// // })
// // app.delete("/api/users/:id",(req,res)=>{
// //   // delete a new user with id
// //   return res.json({status:pending})
// // })

// // due to we have same routes we can do like this
// app.route("/api/users/:id").get((req,res)=>{
//   const id=Number(req.params.id);
//   const user=users.find((user)=>user.id==id)
//   return res.json(user);
// })
// /* then we don't need to write the code seperately  */
// // .get("/api/users/:id",(req,res)=>{
// //   const id=Number(req.params.id);
// //   const user=users.find((user)=>user.id==id)
// //   return res.json(user);
// // });

// /* if we have any request with the same routes name we can do it like this */
// .put((req,res)=>{
  
// })
// .delete((req,res)=>{

// })
// // app.post("/api/user",(req,res)=>{
// //   const body=req.body;
// //   users.push(  body);
// //   fs.writeFile('./MOCK_DATA (1).json',JSON.stringify(users),(err,data)=>{
// //     return res.json({status:"Success",id: user.length+1});
// //   })

// // })




// // Start server

// app.listen(port, () => console.log(`Server is running at http://localhost:${port}`));


const express = require("express");
const fs = require("fs");
const users = require("./MOCK_DATA.json"); // ✅ Importing user data from local JSON file

const app = express();
const port = 8000;

// ✅ Middleware to parse incoming JSON and URL-encoded form data
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// ✅ Route: Just a fun HTML response
app.get("/api/users/html", (req, res) => {
  res.send("This is data for fun");
});

// ✅ Route: Get all users as JSON
app.get("/api/users", (req, res) => {
  return res.json(users);
});

// ✅ Route: Dynamic route to get a specific user by ID
app.route("/api/users/:id")
  .get((req, res) => {
    const id = Number(req.params.id); // Convert id from string to number
    const user = users.find((user) => user.id === id); // Find user by id
    return res.json(user); // Send the found user as response
  })
  .put((req, res) => {
    // 📝 Placeholder for future PUT logic (update user)
    res.json({ status: "PUT route not implemented" });
  })
  .delete((req, res) => {
    // 📝 Placeholder for future DELETE logic (delete user)
    res.json({ status: "DELETE route not implemented" });
  });
  app.post("/api/users", (req, res) => {
  const newUser = req.body;

  users.push(newUser); // Add new user to array

  fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err) => {
    

    res.json({ status: "success", user: newUser });
  });
});
  app.delete("/api/users/:id", (req, res) => {
  const newUser = req.body;

  users.pop(newUser.id); // Add new user to array

  fs.deleteFile("./MOCK_DATA.json", JSON.stringify(users), (err) => {
    

    res.json({ status: "success", user: newUser });
  });
});


// ✅ Start server on defined port
app.listen(port, () =>
  console.log(`Server is running at http://localhost:${port}`)
);
