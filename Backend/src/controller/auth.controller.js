import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import userModel from "../model/user.model.js"

/**
 * @routes POST /api/auth/register
 * @description Register a new user
 * @access Public
 */
async function registerUser(req, res){
    try{
        const {name,email,password}=req.body;
    if(!name || !email || !password){
        return res.status(400).json({message:"All fields are required"})
    }
    const existUser=await userModel.findOne({email});
    if(existUser){
        return res.status(400).json({message:"User already exists"})
    }
    const hashPassword=await bcrypt.hash(password,10);

    const user=await userModel.create({name,email,password:hashPassword});
    const token=jwt.sign({
            id:user._id,
            email,
        },process.env.JWT_SECRET,{expiresIn:"1d"})
    
        res.cookie("token",token,{
            httpOnly:true,
            
        })
    return res.status(200).json({
        message:"User registered successfully",
        success:true,
        email,
        name
    })
    }catch(error){
        console.log(error);
        return res.status(500).json({message:"Internal server error"})
    }
    
}

/**
 * @routes POST /api/auth/login
 * @description Login a user
 * @access Public
 */

async function loginUser(req,res){
    try{
        const {email,password}=req.body;
        if(!email || !password){
            return res.status(400).json({
                message:"All fields are required",
                success: false
            })
        }
        const user=await userModel.findOne({email}).select("+password");
        if(!user){
            return res.status(400).json({
                message:"Invalid credentials",
                success: false
            })
        }
        const comparePassword=await bcrypt.compare(password,user.password);
        if(!comparePassword){
            return res.status(400).json({
                message:"Invalid credentials",
                success: false
            })
        }
        const token=jwt.sign({
            id:user._id,
            email,
        },process.env.JWT_SECRET,{expiresIn:"1d"})
    
        res.cookie("token",token,{
            httpOnly:true,
        })
        res.status(200).json({
            message:"User logged in successfully",
            success:true,
            email,
            name:user.name
        })

    }
    catch(error){
        console.log(error);
        return res.status(500).json({message:"Internal server error"})
    }
}
/**
 * @routes GET /api/auth/getMe
 * @desc To get user details
 * @access Private
 */
async function getMeController(req,res){
    try{
        const user=await userModel.findById(req.user.id);
        if(!user) {
            return res.status(404).json({
                message:"User not found",
                success: false
            })
        }
        return res.status(200).json({
            message:"User details",
            success:true,
            email:user.email,
            name:user.name
        })
    }
    catch(error){
        console.log(error);
        return res.status(500).json({message:"Internal server error"})
    }
}

/**
 * @routes POST /api/auth/logout
 * @desc to logout user
 * @access private
 */
async function logoutController(req,res){
    try{
        res.clearCookie("token");
        return res.status(200).json({
            message:"User logged out successfully",
            success:true
        })
    }
    catch(error){
        console.log(error);
        return res.status(500).json({message:"Internal server error"})
    }
}


/**
 * @route GET /api/auth/google/callback
 * @desc Issue JWT cookie after Google login and redirect to frontend
 */
function googleCallbackController(req, res) {
  const token = jwt.sign(
    { id: req.user._id, email: req.user.email },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.cookie("token", token, { httpOnly: true });
  res.redirect(`${process.env.CLIENT_URL}/dashboard`);
}

export  {registerUser , loginUser,getMeController,logoutController,googleCallbackController};

    