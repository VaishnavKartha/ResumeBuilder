import mongoose from "mongoose";

const colorSchema=new mongoose.Schema({
    palattes:{
        type:[{
            background:String,
            secondary:String,
            text:String,
        }]
    }
})

export const ColorPalatte=mongoose.model("colorPalatte",colorSchema)