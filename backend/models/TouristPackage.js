const mongoose = require("mongoose");

const touristPackageSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    destination: { type: String, required: true, trim: true },
    category: { type: String, required: true }, // Family, Honeymoon, Adventure...
    durationDays: { type: Number, required: true, min: 1 },
    durationNights: { type: Number, required: true, min: 0 },
    price: { type: Number, required: true, min: 0 }, // per person
    discountPrice: { type: Number, min: 0 },
    maxGroupSize: { type: Number, min: 1 },
    departureCity: { type: String },
    transportMode: { type: String }, // Flight, Train, Bus, Car
    hotelCategory: { type: String }, // 3 Star, 4 Star, 5 Star...
    startDate: { type: Date },
    endDate: { type: Date },
    inclusions: [{ type: String }],
    exclusions: [{ type: String }],
    itinerary: { type: String },
    description: { type: String, required: true },
    imageUrl: { type: String },
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("TouristPackage", touristPackageSchema);