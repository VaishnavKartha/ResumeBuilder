import mongoose from "mongoose"

const userSchema=new mongoose.Schema({
    username:{type:String,default:"User"},
    email:{type:String,required:true},
    password:{type:String,required:true},
    profileImg:{type:String,default:""},
},{timestamps:true})

export  const user=mongoose.model("User",userSchema);