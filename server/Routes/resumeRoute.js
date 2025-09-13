import express from 'express'
import protectRoute from '../Middlewares/authMiddle.js';
import { deleteResume, getResumeById, getResumes, saveResume, updateResume } from '../appControllers/resumeControllers.js';

const resumeRouter=express.Router();

resumeRouter.get("/",protectRoute,getResumes);
resumeRouter.get("/:id",protectRoute,getResumeById);
resumeRouter.put("/:id",protectRoute,updateResume);
//resumeRouter.put("/:id/upload-image",protectRoute,updateResumeImages);
resumeRouter.delete("/:id",protectRoute,deleteResume);
resumeRouter.post("/save",protectRoute,saveResume)


export default resumeRouter