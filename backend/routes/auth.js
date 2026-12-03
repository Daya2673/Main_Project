const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const TaxiBooking = require("../models/TaxiBooking");
const PackageBooking = require("../models/PackageBooking");
const { required } = require("../middleware/auth");

// Register
router.post("/register", async (req, res) => {
  try {
    const fullName = (req.body.fullName || "").trim();
    const mobile = (req.body.mobile || "").trim();
    const email = (req.body.email || "").trim().toLowerCase();
    const password = req.body.password || "";

    if (!fullName || !mobile || !email || !password)
      return res.status(400).json({ message: "എല്ലാ fields-ഉം ആവശ്യമാണ്" });
    if (!/^\d{10}$/.test(mobile))
      return res.status(400).json({ message: "Mobile number 10 അക്കം ആയിരിക്കണം" });
    if (password.length < 6)
      return res.status(400).json({ message: "Password കുറഞ്ഞത് 6 അക്ഷരം വേണം" });
    if (await User.findOne({ email }))
      return res.status(400).json({ message: "ഈ email നേരത്തെ register ചെയ്തിട്ടുണ്ട്" });

    const hashed = await bcrypt.hash(password, 10);
    await User.create({ fullName, mobile, email, password: hashed });
    res.status(201).json({ message: "Registered successfully" });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const email = (req.body.email || "").trim().toLowerCase();
    const password = req.body.password || "";

    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password)))
      return res.status(400).json({ message: "Email അല്ലെങ്കിൽ password തെറ്റാണ്" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.json({
      token,
      user: { id: user._id, fullName: user.fullName, email: user.email, mobile: user.mobile },
    });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// Profile + ഈ user-ന്റെ bookings മാത്രം (user id വെച്ച് filter)
router.get("/profile", required, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    if (!user) return res.status(404).json({ message: "User കണ്ടില്ല" });

    const [taxi, packages] = await Promise.all([
      TaxiBooking.find({ user: req.userId }).sort({ createdAt: -1 }).lean(),
      PackageBooking.find({ user: req.userId }).sort({ createdAt: -1 }).lean(),
    ]);
    res.json({ user, taxi, packages });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

module.exports = router;