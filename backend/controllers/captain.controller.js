import { registerCaptainService } from "../services/capatain.sevices.js";
import { validationResult } from "express-validator";
import captainModel from "../models/captain.model.js";
export async function registerCaptain(req,res){
    try{
        const {fullname,email,password,phone,vehicle,location} = req.body
        const errors = validationResult(req)
        if(!errors.isEmpty()){
            return res.status(400).json({success:false,message:errors.array()[0].msg})
        }
        const existingUser = await captainModel.findOne({email})
        if(existingUser){
            return res.status(400).json({success:false,message:"Captain already exists"})
        }
        const captain = await registerCaptainService({fullname,email,password,phone,vehicle,location})
        if(!captain){
            return res.status(400).json({success:false,message:"Captain not registered"})
        }
        const token = captain.generateAuthToken()
        return res.status(201).json({success:true,message:"Captain registered successfully",captain,token})
    }catch(error){
        console.log("error in controller captain",error)
        return res.status(500).json({success:false,message:error.message})
    }
}