const jwt = require("jsonwebtoken");
const { User } = require("../database/models");
const JWT_SECRET = process.env.JWT_SECRET;

const checkAuth = (roles = []) => {
  return async (req, res, next) => {
    const authHeader = req.headers["authorization"];

    if (!authHeader) {
      return res.status(401).json({ message: "No token provided" });
    }

    const parts = authHeader.split(" ");

    if (parts.length !== 2 || parts[0] !== "Bearer") {
      return res.status(401).json({ message: "Token error" });
    }

    const token = parts[1];

    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      const user = await User.findByPk(decoded.id);

      if (!user) {
        return res.status(401).json({ message: "User not found" });
      }
            
      req.user = user; // 👈 full user object (timezone included)

      // Role check
      if (roles.length && !roles.includes(user.role)) {
        return res.status(403).json({ message: "Forbidden: insufficient role" });
      }

      next();
    } catch (error) {
      return res.status(401).json({ message: "Invalid token" });
    }
  };
};

const userAuth = checkAuth(['USER']);
const adminAuth = checkAuth(['ADMIN']);
const commonAuth = checkAuth(['USER','ADMIN']);
const checkBearerToken = checkAuth([]);

module.exports = {
  userAuth,
  adminAuth,
  commonAuth,
  checkBearerToken,
};