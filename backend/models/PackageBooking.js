const mongoose = require("mongoose");

const schema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    package: { type: mongoose.Schema.Types.ObjectId, ref: "TouristPackage" },
    packageTitle: { type: String, required: true },
    destination: { type: String, default: "" },
    travelDate: { type: Date, required: true },
    persons: { type: Number, default: 1 },
    totalPrice: { type: Number, default: 0 },
    status: { type: String, default: "Pending" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("PackageBooking", schema);