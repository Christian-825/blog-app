const jwt = require("jsonwebtoken");
require("dotenv").config();

const JWT_SECRET_KEY = process.env.JWT_SECRET || "ECommerceAPI";

// Token Creation
module.exports.createAccessToken = (user) => {
  const data = {
    id: user._id,
    email: user.email,
    isAdmin: user.role === "admin",
  };
  return jwt.sign(data, JWT_SECRET_KEY, { expiresIn: "7d" });
};

// Token Verification Middleware
module.exports.verify = (req, res, next) => {
  let token = req.headers.authorization;
  if (!token) return res.status(401).json({ auth: "Failed", message: "No token provided" });

  token = token.slice(7); // Remove "Bearer "
  jwt.verify(token, JWT_SECRET_KEY, (err, decoded) => {
    if (err) return res.status(403).json({ auth: "Failed", message: err.message });
    req.user = decoded;
    next();
  });
};

// Admin Only Middleware
module.exports.verifyAdmin = (req, res, next) => {
  if (req.user && req.user.isAdmin) return next();
  return res.status(403).json({ auth: "Failed", message: "Admins only" });
};

// User-Only Middleware
module.exports.verifyUserOnly = (req, res, next) => {
  if (req.user && req.user.isAdmin)
    return res.status(403).json({ auth: "Failed", message: "Admins are not allowed here" });
  next();
};

// Check if Logged In
module.exports.isLoggedIn = (req, res, next) => {
  if (req.user) return next();
  res.sendStatus(401);
};

// Error Handler
module.exports.errorHandler = (err, req, res, next) => {
  console.error(err);
  const statusCode = err.status || 500;
  const message = err.message || "Internal Server Error";
  res.status(statusCode).json({
    error: {
      message,
      errorCode: err.code || "SERVER_ERROR",
      details: err.details || null
    }
  });
};
