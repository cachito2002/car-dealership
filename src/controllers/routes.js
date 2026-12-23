import { Router } from "express";
import { homePage, vehiclesPage, vehiclesDetailPage } from "./index.js";

const router = Router();

router.get("/", homePage);

// ================= ROUTES

router.get("/vehicles", vehiclesPage);
router.get("/vehicle/:id", vehiclesDetailPage);

router.get("/contact-us", (req, res) => {
  const title = "Contact Form";
  res.render("contact", { title });
});

export default router;
