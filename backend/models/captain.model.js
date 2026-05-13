import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const captainSchema = new mongoose.Schema({
  fullname: {
    firstname: {
      type: String,
      required: true,
    },
    lastname: {
      type: String,
    },
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
    unique: true,
  },
  profilePic: {
    type: String,
  },
  vehicle: {
    color: {
      type: String,
    },
    plate: {
      type: String,
    },
    capacity: {
      type: Number,
      default:1
    },
    vehicleType: {
      type: String,
      enum: ["car", "auto", "bike"],
      default: "auto",
    },
    registrationNumber: {
      type: String,
      unique: true,
      required: true,
    },
  },
  location: {
    latitude: {
      type: String,
      required: true,
    },
    longitude: {
      type: String,
      required: true,
    },
  },
  isActive: {
    type: Boolean,
    default: false,
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  ratings: {
    type: [Number],
  },
  rating: {
    type: Number,
    default: 0,
  },
});

captainSchema.methods.generateAuthToken = function () {
  return jwt.sign({ _id: this._id }, process.env.JWT_SECRET, {
    expiresIn: "24h",
  });
};
captainSchema.methods.comparePassword = async function (password) {
  return bcrypt.compare(password, this.password);
};
captainSchema.methods.hashPassword = async function (password) {
  return bcrypt.hash(password, 10);
};

const captainModel = mongoose.model("captain", captainSchema);

export default captainModel;
