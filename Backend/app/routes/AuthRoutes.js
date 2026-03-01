const express = require("express");
const { register, login } = require("../controllers/AuthController");
const { verifyToken, authorizeRole } = require("../middleware/AuthMiddleware");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

// Admin Specific Route
router.get(
  "/admin-data",
  verifyToken,
  authorizeRole("admin", "superadmin"),
  (req, res) => {
    res.json({ message: "Welcome Admin" });
  },
);

module.exports = router;
