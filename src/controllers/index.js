import {
  getAllVehicles,
  getVehicleById,
  getVehicleImages,
} from "../models/vehicles.js";

import { getReviewsByCar } from "../models/reviews.js";
// Route Handlers

const homePage = (req, res) => {
  res.render("home", { title: "Home" });
};

const vehiclesPage = async (req, res) => {
  const vehicles = await getAllVehicles();
  res.render("vehicles", { title: "Vehicles", vehicles });
};

async function vehiclesDetailPage(req, res, next) {
  const id = req.params.id;
  const vehicle = await getVehicleById(id);
  if (!vehicle) {
    const error = new Error("Vehicle not found");
    error.status = 404;
    return next(error);
  }

  const images = await getVehicleImages(id);
  const reviews = await getReviewsByCar(id);
  const reviewError = req.query.error === "true";

  res.render("description", {
    title: `${vehicle.year} ${vehicle.make} ${vehicle.model}`,
    vehicle,
    images,
    reviews,
    reviewError,
  });
}

export { homePage, vehiclesPage, vehiclesDetailPage };
