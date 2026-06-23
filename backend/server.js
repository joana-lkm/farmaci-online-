const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const medicineRoutes = require("./routes/medicineRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/medicines", medicineRoutes);

mongoose.connect(
  "mongodb://127.0.0.1:27017/farmaci"
);

mongoose.connection.once("open", () => {
  console.log("MongoDB Connected");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});