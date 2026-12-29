import { Router } from "express";
import { homePage, vehiclesPage, vehiclesDetailPage } from "./index.js";
import {
  registerPage,
  registerUser,
  logoutUser,
  loginUser,
  loginPage,
} from "./auth.js";

const router = Router();

router.get("/", homePage);

// ================= ROUTES

router.get("/vehicles", vehiclesPage);
router.get("/vehicle/:id", vehiclesDetailPage);
router.get("/register", registerPage);
router.post("/register", registerUser);
router.get("/login", loginPage);
router.post("/login", loginUser);
router.post("/logout", logoutUser);

router.get("/contact-us", (req, res) => {
  const title = "Contact Form";
  res.render("contact", { title });
});

export default router;
