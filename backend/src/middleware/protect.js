const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  const [type, token] = (req.headers.authorization || "").split(" ");

  if (type !== "Bearer" || !token) {
    return res.status(401).json({ success: false, message: "Please login" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded._id;
    next();
  } catch (error) {
    return res
      .status(401)
      .json({ success: false, message: "Session expired, login again" });
  }
};

module.exports = protect;