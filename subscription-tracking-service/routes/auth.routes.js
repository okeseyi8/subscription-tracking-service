import { Router } from "express";
import {  register, login, logOut } from "../controller/auth.controller.js";


const authRouter = Router();

authRouter.post("/login", login);
authRouter.post("/register", register);
authRouter.post("/logout", logOut)


export default authRouter;

