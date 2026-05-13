import User from "../models/User.model.js"
import jwt from "jsonwebtoken"

export async function authenticate(req,res,next){

    const token = req.cookies.token
    if(!token){
        res.status(401).json({message:"Unauthorised access"})
    }
    try{

        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        const user = await User.findById(decoded._id);
        if(!user){
            res.status(401).json({message:"Unauthorised"})
        }
        req.user = user;
        next();

    }catch(error){
        res.status(401).json({message:"Unauthorised"})
    }
}