import express from 'express'
import { getAllPalattes } from '../appControllers/colorControllers.js';

const colorRouter=express.Router();

colorRouter.get("/",getAllPalattes)
export default colorRouter