import { Router } from "express";

const subscriptionRouter = Router();

subscriptionRouter.get("/", (req, res) => {
  // Handle fetching subscriptions logic here
  res.send({
    body: "Fetching subscriptions...",
  });
});
subscriptionRouter.post("/:id", (req, res) => {
    res.send({
        title: "Create Subscription"
    })
})
subscriptionRouter.put("/:id", (req, res) => {
    res.send({
        title: "Update Subscription"
    })
})
subscriptionRouter.delete("/:id", (req, res) => {
    res.send({
        title: "Update Subscription"
    })
})
subscriptionRouter.get("/user/:id", (req, res) => {
    res.send({
        title: "Fetch User Subscriptions"
    })
})
subscriptionRouter.put("/:id/cancel", (req, res) => {
    res.send({
        title: "Cancel User Subscriptions"
    })
})
subscriptionRouter.get("/upcoming-renewals", (req, res) => {
    res.send({
        title: "Fetch Upcoming Renewals"
    })
})

export default subscriptionRouter;
