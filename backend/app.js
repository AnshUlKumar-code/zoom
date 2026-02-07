import express, { json } from "express"
import cors from "cors"
import connectDB from "./config/mongoDB.js";
import 'dotenv/config'
import {Server} from "socket.io"
import {createServer} from "http"
import userRouter from "./routes/userRoute.js";
import { connectToSocket } from "./controllers/socketManager.js";

const PORT=8080


const app=express();
const server=createServer(app);
const io=connectToSocket(server)



app.use(express.json())
app.use(cors())
app.use(express.json())
app.use(express.urlencoded())
connectDB();




app.use("/api/user",userRouter)

app.get("/",(req,res)=>{
    res.json({
        message:"API IS WORKING"
    })
})
 

server.listen(PORT,()=>{
   
    console.log("Server is running on 8080");
    
})

