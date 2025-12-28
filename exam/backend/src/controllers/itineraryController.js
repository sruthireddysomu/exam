const Itinerary = require("../models/Itinerary");

exports.createItinerary = async (req, res) => {
  const itinerary = new Itinerary(req.body);
  await itinerary.save();
  res.json(itinerary);
};

exports.getItineraries = async (req, res) => {
  const itineraries = await Itinerary.find({ userId: req.query.userId });
  res.json(itineraries);
};

exports.updateItinerary = async (req, res) => {
  const updated = await Itinerary.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
};

exports.deleteItinerary = async (req, res) => {
  await Itinerary.findByIdAndDelete(req.params.id);
  res.json({ message: "Itinerary deleted" });
};
