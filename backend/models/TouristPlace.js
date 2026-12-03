const mongoose = require("mongoose");

const touristPlaceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true }, // Beach, Hill Station, Heritage...
    country: { type: String, required: true },
    state: { type: String },
    city: { type: String },
    address: { type: String },
    latitude: { type: Number },
    longitude: { type: Number },
    shortDescription: { type: String, maxlength: 200 },
    description: { type: String },
    imageUrl: { type: String },
    ticketPrice: { type: Number, default: 0 },
    bestSeason: { type: String },
    openingHours: { type: String },
    rating: { type: Number, min: 0, max: 5, default: 0 },
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("TouristPlace", touristPlaceSchema);