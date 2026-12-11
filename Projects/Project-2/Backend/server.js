import express from "express";
import cors from "cors";
import dotenv from "dotenv";
const app = express();
const port = 3000;
app.listen (port, ()=> {
    console.log(`Server is running on port ${port}`);
});
app.get("/", (req, res) => {
  res.send("employee management system");
});