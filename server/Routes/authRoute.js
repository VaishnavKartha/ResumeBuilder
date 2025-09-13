import express from 'express'
import { getUserData, signin, signup } from '../appControllers/auth.js';
import protectRoute from '../Middlewares/authMiddle.js';

const router=express.Router();
router.post("/signin",signin);
router.post("/signup",signup);
router.get("/data",protectRoute,getUserData)

export default router