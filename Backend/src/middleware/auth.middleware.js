import jwt from "jsonwebtoken";


async function authUser(req,res,next){
    try{
        const token=req.cookies.token;
        if(!token){
            return res.status(401).json({message:"Unauthorized"});
        }
        let decode;
        try{
            decode=jwt.verify(token,process.env.JWT_SECRET);
        }catch(err){
            console.log(err);
            return res.status(401).json({message:"Invalid Token"});
        }
        req.user=decode;
        next();
    }
    catch(err){
        console.log(err);
        return res.status(500).json({message:"Internal Server Error"});
    }
}
export default authUser;