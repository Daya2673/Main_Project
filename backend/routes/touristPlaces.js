const router = require("express").Router();
const TouristPlace = require("../models/TouristPlace");

// List all
router.get("/", async (req, res) => {
  try {
    const places = await TouristPlace.find().sort({ createdAt: -1 });
    res.json(places);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// Get one
router.get("/:id", async (req, res) => {
  try {
    const place = await TouristPlace.findById(req.params.id);
    if (!place) return res.status(404).json({ message: "Not found" });
    res.json(place);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// Create
router.post("/", async (req, res) => {
  try {
    const place = await TouristPlace.create(req.body);
    res.status(201).json(place);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

// Update
router.put("/:id", async (req, res) => {
  try {
    const place = await TouristPlace.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!place) return res.status(404).json({ message: "Not found" });
    res.json(place);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

// Delete
router.delete("/:id", async (req, res) => {
  try {
    await TouristPlace.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

module.exports = router;