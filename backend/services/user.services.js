import User from "../models/User.model.js";

export async function createUser({ fullname, email, password }) {
  if (!fullname || !email || !password) {
    return { success: false, message: "All fields are required" };
  }
  const user = await User.findOne({ email });
  if (user) {
    return { success: false, message: "User already exists" };
  }
  const hashedPassword = await User.hashPassword(password);
  const createdUser = await User.create({
    fullname,
    email,
    password: hashedPassword,
  });
  return {
    success: true,
    message: "User created successfully",
    user: createdUser,
  };
}

export async function logInUser({email,password}){
  if(!email || !password){
    return {success:false,message:"All fields are required"}
  }
  const user = await User.findOne({email}).select("+password")
  if(!user){
    return {success:false,message:"Invalid email or password"}
  }
  const isPasswordValid = await user.comparePassword(password)
  if(!isPasswordValid){
    return {success:false,message:"Invalid email or password"}
  }
  const token = user.generateAuthToken();
  return {
    success:true,
    message:"User logged in successfully",
    user,
    token
  }
}


