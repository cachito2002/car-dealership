import { Router } from "express";
import { requireLogin, requireRole } from "../middleware/auth.js";
import { homePage, vehiclesPage, vehiclesDetailPage } from "./index.js";
import {
  registerPage,
  registerUser,
  logoutUser,
  loginUser,
  loginPage,
} from "./auth.js";
import { contactPage, submitContact } from "./contact.js";
import {
  submitReview,
  removeReview,
  editReviewPage,
  saveReview,
} from "./reviews.js";

const router = Router();

router.get("/", homePage);

// ================= ROUTES

router.get("/vehicles", vehiclesPage);
router.get("/vehicle/:id", vehiclesDetailPage);
router.get("/register", registerPage);
router.get(
  "/dashboard",
  requireLogin,
  requireRole("employee", "owner"),
  (req, res) => {
    res.send("Welcome to your account");
  },
);
router.get("/reviews/:id/edit", requireLogin, editReviewPage);
router.post("/reviews/:id/edit", requireLogin, saveReview);
router.get("/contact-us", contactPage);
router.post("/contact-us", submitContact);
router.post("/register", registerUser);
router.get("/login", loginPage);
router.post("/login", loginUser);
router.post("/logout", logoutUser);
router.post("/vehicle/:id/reviews", requireLogin, submitReview);
router.post("/reviews/:id/delete", requireLogin, removeReview);

export default router;
