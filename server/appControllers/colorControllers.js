import { ColorPalatte } from "../models/colorModel.js"
export const getAllPalattes=async(req,res)=>{
    try {
        const palattes=await ColorPalatte.find();
        res.status(200).json(palattes)
        console.log(palattes)
    } catch (error) {
        console.log(error.message)
        res.status(500).json({error:error.message})
    }
}