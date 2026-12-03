const router = require("express").Router();
const TouristPlace = require("../models/TouristPlace");

// URL name -> DB category value
const CATEGORY_MAP = {
  beaches: "Beach",
  hills: "Hill Station",
  mountain: "Adventure",
  waterfalls: "Waterfall",
};

// List all (optional ?category=Beaches)
router.get("/", async (req, res) => {
  try {
    const { category } = req.query;
    const filter = {};

    if (category) {
      const value = CATEGORY_MAP[category.toLowerCase()] || category;
      filter.category = new RegExp(`^${value}$`, "i");
    }

    const places = await TouristPlace.find(filter).sort({ createdAt: -1 });
    res.json(places);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// Category counts for the Categories page
// Returns: { beaches: 1, hills: 1, mountain: 1, waterfalls: 0 }
// NOTE: this must stay ABOVE "/:id"
router.get("/counts", async (req, res) => {
  try {
    const places = await TouristPlace.find({ isActive: true }, "category");
    const counts = {};
    for (const [slug, value] of Object.entries(CATEGORY_MAP)) {
      counts[slug] = places.filter(
        (p) => p.category?.toLowerCase().trim() === value.toLowerCase()
      ).length;
    }
    res.json(counts);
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