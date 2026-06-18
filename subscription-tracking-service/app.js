import express from "express";
import { PORT } from "./config/index.js";
const app = express();




app.get("/", (req, res) => {
  res.send("Hello, World!");
});
const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});



server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Kill the old process or use a different port.`);
    process.exit(1);
  }
});