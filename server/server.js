import express from 'express'
import cors from 'cors'
import connectDB from './config/db.js';
import router from './Routes/authRoute.js';
import resumeRouter from './Routes/resumeRoute.js';
import colorRouter from './Routes/colorRoute.js';
import { ColorPalatte } from './models/colorModel.js';
const App=express();
const PORT=process.env.PORT;
App.use(express.json());
App.use(cors({
    origin: 'http://localhost:5173', 
    credentials: true
}));
App.use("/api/auth",router);
App.use("/api/resume",resumeRouter);
App.use("/api/color",colorRouter)


//addColors();
App.listen(PORT,()=>{
    connectDB();
    console.log("Server running in port",PORT);
})