import Router from "express";

const userRouter = Router();

userRouter.get("users", (req, res) => {
    // Handle fetching users logic here
    res.send({
        body: "Fetching users..."
    });
});

export default userRouter;