import jwt from "jsonwebtoken";
import editorModel from "../model/editor.model.js";

const CLIENT_URL=process.env.CLIENT_URL || "http://localhost:5173";

async function createEditorController(req,res){
    try{
        const {title,language}=req.body;
        if(!title || !language){
            return res.status(400).json({message:"Title and Language are required"})
        }
        const editor = await editorModel.create({
            title,
            language,
            members:[req.user.id]
        })
        const token = jwt.sign({ 
            editorId: editor._id,
            type: "invite" 
        },process.env.INVITE_SECRET,{expiresIn:"7d"})
        const link=`${CLIENT_URL}/join/editor/${token}`
        return res.status(201).json({message:"Editor created successfully",editor,link})
    }
    catch(error){
        console.log("Error In creating Editor",error)
        return res.status(500).json({message:"Internal Server Error"})
    }
}

async function getMyEditorsController(req,res){
    try{
        const editors=await editorModel.find({members:req.user.id}).populate("members", "name email").sort({ updatedAt: -1 });
        return res.status(200).json({
            message:"My editors fetched successfully",
            editors
        })
    }
    catch(error){
        console.log("Error in getting my editors",error);
        return res.status(500).json({message:"Internal Server Error"});
    }
}

async function getEditorController(req,res){
    try{
        const editorId=req.params.id;
        if(!editorId){
            return res.status(400).json({
                message:"Invalid",
                success:false
            })
        }
       const editor=await editorModel.findOne({
            _id:editorId,
            members:{$in:[req.user.id]}
       }).populate("members","name email")
       if(!editor){
        return res.status(404).json({
            message:"Editor not found",
            success:false
        })
       }
       const token=jwt.sign({editorId:editor._id,type:"invite"},process.env.INVITE_SECRET,{expiresIn:"7d"});
       const link=`${CLIENT_URL}/join/editor/${token}`
        return res.status(200).json({
            message:"Editor fetched successfully",
            editor,
            link
        })
    }
    catch(error){
        console.log("Error in getting editor",error);
        return res.status(500).json({message:"Internal Server Error"});
    }
}

async function joinEditorController(req,res){
    try{
        const token =req.params.token;
        if(!token){
            return res.status(400).json({
                message:"Invalid", 
                success:false
            })
        }
        let verifyToken;
        try {
            verifyToken=jwt.verify(token,process.env.INVITE_SECRET)
        }
        catch(error){
            return res.status(403).json({
                message:"Invalid invitation",
                success:false
            })
        }
        const editorId=verifyToken.editorId;
        if(!editorId){
            return res.status(404).json({
                message:"Invalid",
                success:false
            })
        }
        const editorType=verifyToken.type;
        if(editorType!=="invite"){
            return res.status(404).json({
                message:"Invalid invitation",
                success:false
            })
        }
        const editor=await editorModel.findById(editorId)
        if(!editor){
            return res.status(404).json({
                message:"Editor not found",
                success:false
            })
        }
        if(editor.members.includes(req.user.id)){
            return res.status(200).json({
                message:"You are already a member of this editor",
                success:true,
                editorId
            })
        }
        const limit=editor.members.length;
        if(limit>=2){
            return res.status(400).json({
                message:"You cannot join this editor",
                success:false
            })
        }
        editor.members.push(req.user.id);
        await editor.save();
        return res.status(200).json({
            message:"You have successfully joined the editor",
            success:true,
            editorId
        })

    }
    catch(error){
        console.log("Error in joining editor",error);
        return res.status(500).json({message:"Internal Server Error"});
    }
}

export  {createEditorController,getMyEditorsController,getEditorController,joinEditorController}