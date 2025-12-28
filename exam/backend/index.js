require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./src/config/db");

const authRoutes = require("./src/routes/authRoutes");
const itineraryRoutes = require("./src/routes/itineraryRoutes");

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.use("/api", authRoutes);
app.use("/api", itineraryRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
