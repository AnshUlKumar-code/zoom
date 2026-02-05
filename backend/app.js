import express, { json } from "express"
import cors from "cors"
import connectDB from "./config/mongoDB.js";
import 'dotenv/config'



const app=express();
const PORT=8080
connectDB();


app.use(express.json())
app.use(cors())

app.listen(PORT,()=>{
    console.log("Server is running on 8080");
    
})

