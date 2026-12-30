import express from "express";
import rateLimit from "express-rate-limit";

import {
  registerUser,
  loginUser
} from "../controllers/authController.js";

const router = express.Router();

// Rate Limiter
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: {
    success: false,
    message: "Too many requests. Please try again after 15 minutes."
  },
  standardHeaders: true,
  legacyHeaders: false
});

// Register User
router.post("/register", authLimiter, registerUser);

// Login User
router.post("/login", authLimiter, loginUser);

export default router;