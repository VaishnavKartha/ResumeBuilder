import mongoose from 'mongoose'

const connectDB=async()=>{
    try {
        mongoose.connection.on('connected',()=>console.log("db connection successful"));
        await mongoose.connect(`${process.env.MONGODB_URI}/resumedb`)
        
    } catch (error) {
        console.log(error.message);
    }
    
}

export default connectDB;