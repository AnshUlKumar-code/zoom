import mongoose, { Types } from "mongoose";

const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{type:String,
        unique:true,
        required:true
    },
    password:{type:String},
    // status:{type:String},
    token:{type:String}
    
})

const userModel=mongoose.model("user",userSchema)

export   {userModel};


