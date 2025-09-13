import jwt from 'jsonwebtoken'
import { user } from '../models/userSchema.js';
const protectRoute=async(req,res,next)=>{
    const token=req.headers.authorization;
    if(!token){
        return res.status(400).json({message:"Not Authorized"});
    }    

    try {
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        if(!decoded){
            return res.status(400).json({message:"Not Authorized"});
        }
        req.user=await user.findById(decoded.userId).select("-password");
        next();
    } catch (error) {
        console.log(error.message)
        res.status(500).json({message:error.message});
    }
}

export default protectRoute