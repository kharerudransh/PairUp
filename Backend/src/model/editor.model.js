import mongoose from "mongoose";

const editorSchema=new mongoose.Schema({
    title:{
        required:true,
        type:String,
        trim:true
    },
    language:{
        type:String ,
        required:true,
        enum: ["javascript", "python", "java", "c", "cpp"]
    },
    members: {
        type: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
        validate: {
            validator: (arr) => arr.length >= 1 && arr.length <= 2,
            message: "An editor must have 1 or 2 members",
        },
        index: true,
    }
},{timestamps:true})

const editorModel= mongoose.model("Editor",editorSchema);
export default editorModel;