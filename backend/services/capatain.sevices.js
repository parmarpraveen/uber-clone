import captainModel from "../models/captain.model.js";

export const registerCaptainService = async({fullname,email,password,phone,vehicle,location})=>{
    try{
        const captain =  await captainModel.create({
            fullname,
            email,
            password,
            phone,
            vehicle,
            location
        })
        return captain;
    }catch(error){
        console.log("error in captain service",error)
        throw error
    }
}