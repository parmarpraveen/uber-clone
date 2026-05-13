import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
const userSchema = new mongoose.Schema({
    fullname: {
        firstname: {
            type: String,
            required: true,
            minLength: [3, "First name must be at least 3 characters long"],
        },
        lastname: {
            type: String,
            minLength: [3, "Last name must be at least 3 characters long"],
        }
    },
    email: {
        type: String,
        required: true,
        unique:true,

    },
    password: {
        type: String,
        required: true,
        select:false
    },
    // role: {
    //     type: String,
    //     enum: ["rider", "driver"],
    //     required: true,
    // },

    socketId: {
        type: String,
    },
    isOnline: {
        type: Boolean,
        default: false,
    },

}, { timestamps: true })

// userSchema.pre("save",async function(next){
//     if(!this.isModified("password")) return next();
//     this.password = await bcrypt.hash(this.password,10);
//     next();
// });

userSchema.methods.generateAuthToken = function(){
    return jwt.sign({_id:this._id},process.env.JWT_SECRET,{expiresIn:"2d"});
};

userSchema.methods.comparePassword = async function(password){
    return await bcrypt.compare(password,this.password);
};

userSchema.statics.hashPassword = async function(password){
    return await bcrypt.hash(password,10);
};

const User = mongoose.model("User", userSchema);
export default User;