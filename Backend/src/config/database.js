import mongoose from "mongoose";

async function connectToDB(){
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("mongodb is connected ")
    }
    catch(err){
        console.error("MongoDB connection failed:", err.message);
        process.exit(1);
    }
}
export default connectToDB;