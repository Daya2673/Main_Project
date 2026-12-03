const mongoose = require("mongoose");

const taxiBookingSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true },
    tripType: {
      type: String,
      required: true,
      enum: ["One Way", "Round Trip", "Airport Transfer", "Local Rental"],
    },
    pickupLocation: { type: String, required: true, trim: true },
    dropLocation: { type: String, required: true, trim: true },
    pickupDate: { type: Date, required: true },
    pickupTime: { type: String, required: true },
    returnDate: { type: Date },
    vehicleType: { type: String, required: true },
    passengers: { type: Number, required: true, min: 1 },
    luggage: { type: Number, min: 0, default: 0 },
    specialRequest: { type: String },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

    // admin മാത്രം മാറ്റുന്നവ
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Completed", "Cancelled"],
      default: "Pending",
    },
    fare: { type: Number, min: 0 },
    adminNote: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("TaxiBooking", taxiBookingSchema);