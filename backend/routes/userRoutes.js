const express = require("express");
const {
  registerUser,
  authUser,
  allUsers,
} = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.route("/").post(registerUser);
router.post("/login", authUser);
router.route("/").get(protect, allUsers); // The request/route will have to First go through this middleware{PROTECT}. Also, here we are protecting this route so only logged in users can access it.

module.exports = router;
