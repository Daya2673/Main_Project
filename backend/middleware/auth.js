const jwt = require("jsonwebtoken");

const getId = (req) => {
  const h = req.headers.authorization || "";
  const token = h.startsWith("Bearer ") ? h.slice(7) : null;
  if (!token) return null;
  return jwt.verify(token, process.env.JWT_SECRET).id;
};

// login നിർബന്ധം
exports.required = (req, res, next) => {
  try {
    const id = getId(req);
    if (!id) return res.status(401).json({ message: "ആദ്യം login ചെയ്യുക" });
    req.userId = id;
    next();
  } catch {
    res.status(401).json({ message: "Session തീർന്നു, വീണ്ടും login ചെയ്യുക" });
  }
};

// login ഉണ്ടെങ്കിൽ മാത്രം user id എടുക്കും, ഇല്ലെങ്കിലും കുഴപ്പമില്ല
exports.optional = (req, res, next) => {
  try {
    req.userId = getId(req) || undefined;
  } catch {}
  next();
};