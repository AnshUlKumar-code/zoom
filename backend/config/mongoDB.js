import mongoose from "mongoose"

async function connectDB(){
    try {
        // const db_Name="zoom"
        console.log(process.env.MONGO_URL);
        
         await mongoose.connect(process.env.MONGO_URL);
         console.log("Connected to db");
         
    } catch (error) {
        console.log("Error :" + error.message);
        
        
    }
}
export default connectDB;