import express from "express";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.routes.js";
import foodRouter from "./routes/food.routes.js";
import foodPartnerRouter from "./routes/food-partner.routes.js";
import { config } from "./config/config.js";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: config.FRONTEND_URL || "http://localhost:5173",
    credentials: true
}))

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Server is running"
    });
});

app.use("/api/auth", authRouter);
app.use("/api/food", foodRouter);
app.use("/api/food-partner", foodPartnerRouter);

export default app;