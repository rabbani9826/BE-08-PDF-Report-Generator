import express from "express";
import dotenv from "dotenv";

import reportRoutes from "./routes/reportRoutes.js";

dotenv.config();

const app = express();

app.use(express.json());

// Health check
app.get("/health", (req, res) => {
    res.json({
        status: "ok",
        message: "BE-08 PDF Report Generator API is running"
    });
});

// Report API routes
app.use("/api/reports", reportRoutes);

// Root endpoint
app.get("/", (req, res) => {
    res.json({
        project: "BE-08 PDF Report Generator",
        status: "running",
        endpoints: [
            "GET /health",
            "GET /api/reports/data",
            "POST /api/reports/generate",
            "GET /api/reports/jobs",
            "GET /api/reports/jobs/:jobId",
            "GET /api/reports/jobs/:jobId/download"
        ]
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});