import mongoose from "mongoose"

export const connectDB = async () => {
    try {

        await mongoose.connect(process.env.MONGO_URI);
        console.log("Databse Connected");

    } catch (error) {

        console.error("Error connecting MongoDB:", error);

        //exit with failure
        process.exit(1);
        
    }
}