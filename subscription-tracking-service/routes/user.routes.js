import Router from "express";

const userRouter = Router();

userRouter.get("/", (req, res) => {
  // Handle fetching users logic here
  res.send({
    body: "Fetching users...",
  });
});
userRouter.get("/:id", (req, res) => {
  // Handle fetching users logic here
  res.send({
    title: "Get user Details",
  });
});
userRouter.post("/", (req, res) => {
  // Handle creating user logic here
  res.send({
    title: "Create User",
  });
});
userRouter.put("/:id", (req, res) => {
  // Handle updating user logic here
  res.send({
    title: "Update User",
  });
});
userRouter.delete("/:id", (req, res) => {
  // Handle deleting user logic here
  res.send({
    title: "Delete User",
  });
});

export default userRouter;
