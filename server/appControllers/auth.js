
import bcrypt, { genSalt, hash } from 'bcrypt'
import { user } from '../models/userSchema.js';
import jwt from 'jsonwebtoken'

const generateToken=(userId)=>{
    const payload=userId;
    return jwt.sign({userId},process.env.JWT_SECRET)
}

export const signup=async(req,res)=>{
    try {
        
   
        const {username,email,password}=req.body;
        if(!email||!password){
            return res.status(400).json({message:"Email and password are mandatory"})
        }

        if(password.length<6){
            return res.status(400).json({message:"Password should be atleast 6 character long"})
        }

        const existingUser=await user.findOne({email:email})

        if(existingUser){
            return res.status(400).json({message:"User already exists"})
        }
        else{
            const salt=await genSalt(10);
            const hashedPassword=await hash(password,salt);

            const newUser=new user({
                username,
                email,
                password:hashedPassword
            })

            await newUser.save();

            

            const token=generateToken(newUser._id.toString());
            res.status(201).json({id:newUser._id,username:newUser.username,email:newUser.email,token});
        }
 } catch (error) {
    res.status(500).json({message:"internal Server Error"})
    console.log(error.message);       
}
    
}



export const signin=async(req,res)=>{
    try {
        
    
        const {email,password}=req.body;

        if(!email||!password||password.length<6){
            return res.status(400).json({message:"Invalid Credentials"});
        }

        const isUser=await user.findOne({email});

        if(!isUser){
            return res.status(400).json({message:"User doesnt exist"});
        }

        const isValidPassword=await bcrypt.compare(password,isUser.password)

        if(!isValidPassword){
            return res.status(400).json({message:"Incorrect Password"});
        }

        const token=generateToken(isUser._id.toString());
        res.status(201).json({id:isUser._id,username:isUser.username,email:isUser.email,token});

    } catch (error) {
        res.status(500).json({message:"internal Server Error"})
        console.log(error.message);       
    }

}


export const getUserData=(req,res)=>{
    try {
        const user=req.user;
        
        if(user){
            console.log(user);
            return res.status(200).json(user);
        }
    } catch (error) {
        res.status(500).json({message:"internal Server Error"})
        console.log(error.message);       
    }
}
