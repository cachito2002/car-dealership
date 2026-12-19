import { Router } from "express";
import { homePage } from "./index.js";

const router = Router();

router.get("/", homePage);

// ================= ROUTES

router.get("/vehicles", (req, res) => {
  const title = "Vehicles";
  res.render("vehicles", { title });
});

router.get("/contact-us", (req, res) => {
  const title = "Contact Form";
  res.render("contact", { title });
});

export default router;
