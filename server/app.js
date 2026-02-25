import express from "express";
import colors from "colors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRouter.js";
import CategoryRouter from "./routes/categoryRouter.js"
import ProductRouter from "./routes/productRouter.js"
const app = express();
dotenv.config({path: './config.env'});
app.use(express.json({ limit : "10mb"}));
dotenv.config();
  connectDB();
  app.use("/api/v1/auth", authRoutes);
  app.use("/api/v1/category", CategoryRouter);
  app.use("/api/v1/product", ProductRouter);

app.get("/", (req, res) => {
    res.send("<h1>Welcome to ecommerce app</h1>");
  });

  //PORT
  const PORT = process.env.PORT || 8080; 

  //run listen
  app.listen(PORT, () => {
    console.log(`Server Running on Mode On port ${PORT}`.bgCyan.white);
  });