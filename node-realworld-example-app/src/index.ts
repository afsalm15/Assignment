import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import userRoutees from "./routes/user-routes";
import connectDB  from "./db/dbinit";
 
dotenv.config();
 
const app = express();
app.use(express.json());
 
app.use(cors({
  origin: "*",
  methods: "GET,POST,PUT,DELETE",
  allowedHeaders: ["Content-Type", "Authorization"]
}));
 console.log('0000000000000000000')
app.use("/api/users", userRoutees);

connectDB()
  .then(() => {
    console.log("✅ Database connected successfully");
    // Register routes after DB is connected
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`🚀 Server listening on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Database connection failed", err);
    process.exit(1); // exit if DB connection fails
  });
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
console.log(`Server listening on port ${PORT}`);
});