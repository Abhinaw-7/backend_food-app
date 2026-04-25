/* //json payload read karne k liye middle ware
//Agar request body me JSON data (payload)
// aata hai, to usko JS object me convert karke
//  req.body me store kare.
app.use(express.json())

 */
// const express = require("express");
// const app = express();

// // JSON payload read karne ke liye
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));


// // Dummy data
// let users = [
//   { id: 1, name: "Abhi", age: 21 },
//   { id: 2, name: "Raj", age: 25 }
// ];

// // 1️ GET request — data bhejna
// app.get("/users", (req, res) => {
//   res.json(users);
// });

// // 2️ POST request — data lena (payload)
// app.post("/users", (req, res) => {
//   const newUser = req.body; // Jo client bhejega
//   users.push(newUser); // List me add kar diya
//   res.json({
//     message: "User added successfully ",
//     allUsers: users
//   });
// });

// //delete
// app.delete("/users/:id", (req, res) => {
//   const id = parseInt(req.params.id);
//   users = users.filter(u => u.id !== id);
//   res.json({ message: "User deleted successfully", users });
// });

// app.put("/users/:id", (req, res) => {
//   const id = parseInt(req.params.id);
//   const { name, age } = req.body;

//   const index = users.findIndex(user => user.id === id);

//   if (index === -1) {
//     return res.status(404).json({ message: "User not found" });
//   }

//   // Replace old data completely
//   users[index] = { id, name, age };

//   res.json({ message: "User updated", user: users[index] });
// });

// // Server start
// app.listen(3000, () => {
//   console.log(" Server 3000 port par chal raha hai...");
// });

