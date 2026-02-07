import { Router } from "express";
// import signup from "../controllers/userController.js"
import { login, signup } from "../controllers/userController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";



const userRouter=Router();

userRouter.post("/signup",signup)
userRouter.post("/login",login)
// userRouter.post("/activity/add")//add to an activity
// userRouter.get("/activity/user")// get user activity


export default userRouter;