import mongoose from "mongoose";

const userSchema=new mongoose.Schema({
    name:String,
    email:{String,
        unique:true,
        require:true
    },
    password:String,
    status:String,
    
})

const userModel=mongoose.model("user",userSchema)

export {userSchema};


