import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import scanRoutes from "./routes/scans/scanRoutes.js";
import cors from "cors"; // ✅ import cors

dotenv.config();


const mongoURI = process.env.MONGO_URL;
const port = process.env.PORT || 5000;
const app = express();
app.use(cors()); // ✅ Enable CORS for all origins
app.use(express.json());

app.use("/api/scans", scanRoutes);
 

mongoose
  .connect(mongoURI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

app.get("/", (req, res) => {
  res.send("Server is running.");
});

app.listen(port, () => {
  console.log(`🚀 App is running on port ${port}`);
});
