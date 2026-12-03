const router = require("express").Router();
const { required } = require("../middleware/auth");
const TouristPackage = require("../models/TouristPackage");
const PackageBooking = require("../models/PackageBooking");

router.post("/", required, async (req, res) => {
  try {
    const pkg = await TouristPackage.findById(req.body.packageId);
    if (!pkg) return res.status(404).json({ message: "Package കണ്ടില്ല" });
    if (!req.body.travelDate)
      return res.status(400).json({ message: "Travel date ആവശ്യമാണ്" });

    const persons = Math.max(1, Number(req.body.persons) || 1);
    const unit = pkg.discountPrice || pkg.price || 0;

    const booking = await PackageBooking.create({
      user: req.userId,
      package: pkg._id,
      packageTitle: pkg.title,
      destination: pkg.destination,
      travelDate: req.body.travelDate,
      persons,
      totalPrice: unit * persons,
    });
    res.status(201).json(booking);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

module.exports = router;