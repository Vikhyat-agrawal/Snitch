import mongoose from 'mongoose';
import config from './config.js';

const connectDB = async () =>{
    try {
        await mongoose.connect(config.MONGODB_URI)
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        process.exit(1); // Exit the process with failure
    }
}

export default connectDB;