import express from "express";
import { body } from "express-validator";
import { registerUser ,logInUser ,getUserProfile,logoutUser} from "../controllers/user.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";

const userRouter = express.Router();

userRouter.post(
  "/signup",
  [
    body("email").isEmail().withMessage("Invalid email"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters long"),
    body("fullname.firstname")
      .isLength({ min: 3 })
      .withMessage("First name must be at least 3 characters long"),
    body("fullname.lastname")
      .isLength({ min: 3 })
      .withMessage("Last name must be at least 3 characters long"),
  ],
  registerUser,
);

userRouter.post("/login",[
    body("email").isEmail().withMessage("Invalid email"),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters long")
],logInUser)

userRouter.get("/profile",authenticate,getUserProfile)

userRouter.post("/logout",authenticate,logoutUser)
export default userRouter;
