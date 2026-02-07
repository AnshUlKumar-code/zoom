import jwt from "jsonwebtoken"

const authMiddleware=(req,res,next)=>{
    const token=req.headers.token;
    const user=jwt.verify(token,process.env.JWT_SECRET);
    if(user){
      req.userId=user.id
        next();
    }else{
        res.json({
            success:false,
            message:"Invalid token"
        })
    }

}
export {authMiddleware}