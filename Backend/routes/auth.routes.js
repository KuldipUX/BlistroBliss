import express,{Router} from "express"
import { signUp ,contactUs, Login, Logout,BookTable} from "../controllers/auth.controllers.js"

const authRouter = Router();  



authRouter.post("/signup",signUp)
authRouter.post("/contactus",contactUs)
authRouter.post("/login",Login)
authRouter.post("/logout",Logout)
authRouter.post("/bookTable",BookTable)
export default authRouter