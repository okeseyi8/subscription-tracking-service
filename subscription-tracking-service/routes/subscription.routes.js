import { Router } from "express";

const subscriptionRouter = Router();

subscriptionRouter.get("/subscriptions", (req, res) => {
  // Handle fetching subscriptions logic here
  res.send({
    body: "Fetching subscriptions...",
  });
});

export default subscriptionRouter;
