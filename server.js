import express from "express";

const app = express();

const PORT = 3000;

// Middleware
app.use(express.json());

// Health Check API
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "ok",
        message: "BE-08 PDF Report Generator API is running"
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});