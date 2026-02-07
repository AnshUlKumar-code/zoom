
import { userModel } from "../models/userModel.js";
import bcrypt, { genSalt } from "bcrypt"
import z, {  success } from "zod"
import jwt from "jsonwebtoken"


const signup=async(req,res)=>{
  try {
      const {name,email,password}=req.body;
      const User=z.object({
        name:z.string(),
        email:z.string().email(),
        password:z.string().min(5).max(10)
      })

      const parsedDataSuccess=User.safeParse(req.body)
      if(!parsedDataSuccess.success){
        res.json({
            success:false,
            message:"validation error"
        })
        return
      }

      const user=await userModel.findOne({email});
      if(user){
        res.json({
            success:false,
            message:"user  already exists with similar credentials"
        })
        return;
      }
      const salt=await bcrypt.genSalt(10);
      const hashedPassword=await bcrypt.hash(password,salt)
  
      // const token=jwt.sign({id:person._id},process.env.JWT_SECRET)
      const person = await userModel.create({
        name,
        email,
        password:hashedPassword,
    
      })
      
      res.json({
        success:true,
     
        message:"you have signed in"
      })
  } catch (error) {
    console.log(error);
    res.json({success:false,message:error.message})
    
    
  }
}


const login=async(req,res)=>{
  try {
    const {email,password}=req.body
    const User=await userModel.findOne({email:email})
    if(!User){
      res.json({success:false,message:"User not found or invalid credentials"})
      return;
    }
    const valid=await bcrypt.compare(password,User.password)
    if(!valid){
      res.json({
        success:false,
        message:"wrong password"
      })
    }else{
      const token=jwt.sign({id:User._id},process.env.JWT_SECRET)
      User.token=token
      await User.save()
      
      res.json({
        success:true,
        token,
        message:"You have successfully logged in"
      })
    }
    
  } catch (error) {
    console.log(error);
    res.json({success:false,message:error.message})
    
    
  }
}


export  {signup,login}