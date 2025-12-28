const mongoose = require("mongoose");

const itinerarySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  destination: String,
  activities: [String],
  schedule: String,
  tripDetails: String
});

module.exports = mongoose.model("Itinerary", itinerarySchema);
