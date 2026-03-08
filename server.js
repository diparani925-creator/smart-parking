const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Connect to MongoDB (local or Atlas)
mongoose.connect("mongodb://localhost:27017/parkingDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Define schema
const spotSchema = new mongoose.Schema({
  id: Number,
  status: String
});

const Spot = mongoose.model("Spot", spotSchema);

// Initialize spots if empty
Spot.countDocuments({}, async (err, count) => {
  if (count === 0) {
    await Spot.insertMany([
      { id: 1, status: "available" },
      { id: 2, status: "available" },
      { id: 3, status: "reserved" },
      { id: 4, status: "available" }
    ]);
  }
});

// API routes
app.get("/spots", async (req, res) => {
  const spots = await Spot.find();
  res.json(spots);
});

app.post("/reserve", async (req, res) => {
  const { id } = req.body;
  await Spot.updateOne({ id }, { status: "reserved" });
  res.json({ message: "Spot reserved!" });
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));