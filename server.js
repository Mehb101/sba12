import dotenv from "dotenv";
dotenv.config();

import express from "express";
const app = express();

const PORT = process.env.PORT || 3001;

import movieRoutes from "./routes/movieRoutes.js";

app.use("/api", movieRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
