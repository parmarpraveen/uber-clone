import User from "../models/User.model.js";
import { createUser,logInUser as serviceLogInCheck, } from "../services/user.services.js";
import { validationResult } from "express-validator";
export const registerUser = async (req, res) => {
  try {
    const { fullname, email, password } = req.body;    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { user ,success,message} = await createUser({ fullname, email, password });
    if (!success) {
      return res.status(400).json({message});
    }
    return res
      .status(201)
      .json({ message: "User registered successfully", user });
  } catch (error) {
    console.log("error in creating user controller",error)
    return res.status(500).json({ message: error.message });
  }
};

export const logInUser = async(req,res)=>{
    try {
        const {email,password} = req.body;
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        const { user ,success,message,token} = await serviceLogInCheck({ email, password });
        if (!success) {
            return res.status(400).json({message});
        }
        return res.status(201).cookie("token",token).json({message:"User logged in successfully",user});
    } catch (error) {
        console.log("error in logging in user controller",error)
        return res.status(500).json({ message: error.message });
    }
}

export const getUserProfile = async(req,res)=>{
    try {
        const user = await User.findById(req.user._id);
        if(!user){
            res.status(401).json({message:"User not found"})
        }
        return res.status(200).json({user});
    } catch (error) {
        console.log("error in getting user profile controller",error)
        return res.status(500).json({ message: error.message });
    }
}

export const logoutUser = async(req,res)=>{
    try {
        res.clearCookie("token");
        return res.status(200).json({message:"User logged out successfully"});
    } catch (error) {
        console.log("error in logging out user controller",error)
        return res.status(500).json({ message: error.message });
    }
}