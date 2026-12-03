const router = require("express").Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const Category = require("../models/Category");
const TouristPlace = require("../models/TouristPlace");

const uploadDir = path.join(__dirname, "..", "uploads");
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `cat-${Date.now()}-${Math.round(Math.random() * 1e6)}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
  fileFilter: (req, file, cb) => {
    if (/^image\/(jpeg|png|webp|gif|avif)$/.test(file.mimetype)) cb(null, true);
    else cb(new Error("JPG, PNG, WEBP, GIF, AVIF images മാത്രം അനുവദനീയം"));
  },
});

const uploadImage = (req, res, next) =>
  upload.single("image")(req, res, (err) => {
    if (err) {
      const msg = err.code === "LIMIT_FILE_SIZE" ? "Image 2MB-യിൽ കൂടരുത്" : err.message;
      return res.status(400).json({ message: msg });
    }
    next();
  });

const fileUrl = (f) => (f ? `/uploads/${f.filename}` : "");
const removeFile = (img) => {
  if (img) fs.unlink(path.join(__dirname, "..", img), () => {});
};
const findByName = (name) =>
  Category.findOne({ name }).collation({ locale: "en", strength: 2 });

// List
router.get("/", async (req, res) => {
  try {
    res.json(await Category.find().sort({ name: 1 }));
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// Create
router.post("/", uploadImage, async (req, res) => {
  try {
    const name = (req.body.name || "").trim();
    if (!name) {
      removeFile(fileUrl(req.file));
      return res.status(400).json({ message: "Category name ആവശ്യമാണ്" });
    }
    if (await findByName(name)) {
      removeFile(fileUrl(req.file));
      return res.status(400).json({ message: "ഈ category നേരത്തെ ഉണ്ട്" });
    }
    const cat = await Category.create({ name, image: fileUrl(req.file) });
    res.status(201).json(cat);
  } catch (e) {
    removeFile(fileUrl(req.file));
    res.status(400).json({ message: e.message });
  }
});

// Update
router.put("/:id", uploadImage, async (req, res) => {
  try {
    const cat = await Category.findById(req.params.id);
    if (!cat) {
      removeFile(fileUrl(req.file));
      return res.status(404).json({ message: "Not found" });
    }

    const name = (req.body.name || "").trim() || cat.name;
    const dup = await findByName(name);
    if (dup && String(dup._id) !== String(cat._id)) {
      removeFile(fileUrl(req.file));
      return res.status(400).json({ message: "ഈ category നേരത്തെ ഉണ്ട്" });
    }

    const oldName = cat.name;
    if (req.file) {
      removeFile(cat.image);
      cat.image = fileUrl(req.file);
    } else if (req.body.removeImage === "true") {
      removeFile(cat.image);
      cat.image = "";
    }
    cat.name = name;
    await cat.save();

    // പേര് മാറ്റിയാൽ ആ category-യിലെ places-ഉം മാറ്റുക
    if (oldName !== name) {
      await TouristPlace.updateMany({ category: oldName }, { category: name });
    }
    res.json(cat);
  } catch (e) {
    removeFile(fileUrl(req.file));
    res.status(400).json({ message: e.message });
  }
});

// Delete
router.delete("/:id", async (req, res) => {
  try {
    const cat = await Category.findById(req.params.id);
    if (!cat) return res.status(404).json({ message: "Not found" });

    const used = await TouristPlace.countDocuments({ category: cat.name });
    if (used > 0) {
      return res.status(400).json({
        message: `${used} tourist place(s) ഈ category ഉപയോഗിക്കുന്നു. ആദ്യം അവയുടെ category മാറ്റുക.`,
      });
    }
    removeFile(cat.image);
    await cat.deleteOne();
    res.json({ message: "Deleted" });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

module.exports = router;