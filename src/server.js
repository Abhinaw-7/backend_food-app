const express = require("express");
const app = express();
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");




dotenv.config();
console.log(process.env.MONGO_URI);
connectDB();

app.use(cors()); // Allow cross-origin requests
app.use(express.json());

// Auth Routes
const userRoutes = require("./routes/userRoutes");
const restaurantRoutes = require("./routes/restaurantRoutes");
const orderRoutes = require("./routes/orderRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

app.use("/api/users", userRoutes);
app.use("/api/restaurants", restaurantRoutes);
app.use("/api/orders", orderRoutes);

app.get("/",(req,res)=>{
    res.send("hello app is running")
})

// Error Middleware
app.use(notFound);
app.use(errorHandler);

app.listen(5000, () => {
    console.log("Server is running on port 5000");
});