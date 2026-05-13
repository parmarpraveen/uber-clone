import express from "express";
import { body } from "express-validator";
import { registerCaptain } from "../controllers/captain.controller.js";

const captainRouter = express.Router();

captainRouter.post(
  "/signup",
  [
    body("email").isEmail().withMessage("Invalid email"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters long"),
    body("phone")
      .isLength({ min: 10 })
      .withMessage("Phone must be at least 10 digits long"),
    body("fullname.firstname")
      .isLength({ min: 3 })
      .withMessage("First name must be at least 3 characters long"),
    body("fullname.lastname")
      .isLength({ min: 3 })
      .withMessage("Last name must be at least 3 characters long"),
    body("vehicle.registrationNumber")
      .isLength({ min: 6 })
      .withMessage("Registration number must be at least 6 characters long"),
    body("vehicle.plate")
      .isLength({ min: 3 })
      .withMessage("Plate number must be at least 3 characters long"),
    body("vehicle.color")
      .isLength({ min: 3 })
      .withMessage("Color must be at least 3 characters long"),
    body("vehicle.capacity")
      .isLength({ min: 1 })
      .withMessage("Capacity must be at least 1 character long"),
    body("location.latitude")
      .isLength({ min: 1 })
      .withMessage("Latitude must be at least 1 character long"),
    body("location.longitude")
      .isLength({ min: 1 })
      .withMessage("Longitude must be at least 1 character long"),
    body("vehicle.vehicleType")
      .isIn(["car", "auto", "bike"])
      .withMessage("Invalid vehicle type"),
  ],
  registerCaptain,
);

export default captainRouter;
