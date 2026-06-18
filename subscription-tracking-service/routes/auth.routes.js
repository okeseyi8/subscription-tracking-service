import { Router } from "express";

const authRouter = Router();

authRouter.post("/login", (req, res) => {
  // Handle login logic here
});
authRouter.post("/register", (req, res) => {
  // Handle registration logic here
});

export default authRouter;
