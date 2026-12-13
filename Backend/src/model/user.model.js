import mongoose from "mongoose";


export const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true
    },
    googleId:{
        type:String,
        unique:true,
        sparse:true,
    },
    password:{
        type:String,
        select:false
    },

    
},
{timestamps:true}
)

const userModel = mongoose.model("User",userSchema);
export default  userModel;