const router = require("express").Router();
const TaxiBooking = require("../models/TaxiBooking");
const { optional } = require("../middleware/auth"); // ✅

// List all (admin)
router.get("/", async (req, res) => {
  try {
    res.json(await TaxiBooking.find().sort({ createdAt: -1 }));
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// Get one (admin)
router.get("/:id", async (req, res) => {
  try {
    const item = await TaxiBooking.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Not found" });
    res.json(item);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// Create (website users) - status/fare/adminNote ഇവിടെ അനുവദിക്കില്ല
router.post("/", optional, async (req, res) => { // ✅ optional
  try {
    const { status, fare, adminNote, user, ...data } = req.body; // ✅ body-യിൽ നിന്ന് user എടുക്കില്ല
    const item = await TaxiBooking.create({ ...data, user: req.userId }); // ✅ login user-ന്റെ id
    res.status(201).json(item);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

// Update (admin) - status, fare, note
router.put("/:id", async (req, res) => {
  try {
    const item = await TaxiBooking.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) return res.status(404).json({ message: "Not found" });
    res.json(item);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

// Delete (admin)
router.delete("/:id", async (req, res) => {
  try {
    await TaxiBooking.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

module.exports = router;