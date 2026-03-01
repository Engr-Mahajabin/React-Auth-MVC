const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./app/config/db");
const authRoutes = require("./app/routes/AuthRoutes");
const cors = require("cors");

dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api/auth", authRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));
