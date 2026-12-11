import express from "express";

import { getBookstoreReport } from "../services/reportService.js";

import {
    createReportJob,
    getReportJob,
    getAllReportJobs
} from "../services/jobService.js";

const router = express.Router();

// Get report statistics
router.get("/data", (req, res) => {
    try {
        const report = getBookstoreReport();

        res.json({
            success: true,
            data: report
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Create background PDF job
router.post("/generate", (req, res) => {
    try {
        const job = createReportJob();

        res.status(202).json({
            success: true,
            message: "PDF report job queued successfully.",
            job
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Get all report jobs
router.get("/jobs", (req, res) => {
    res.json({
        success: true,
        jobs: getAllReportJobs()
    });
});

// Check individual job status
router.get("/jobs/:jobId", (req, res) => {
    const job = getReportJob(req.params.jobId);

    if (!job) {
        return res.status(404).json({
            success: false,
            message: "Report job not found."
        });
    }

    const { filePath, ...publicJob } = job;

    res.json({
        success: true,
        job: publicJob
    });
});

// Download completed PDF
router.get("/jobs/:jobId/download", (req, res) => {
    const job = getReportJob(req.params.jobId);

    if (!job) {
        return res.status(404).json({
            success: false,
            message: "Report job not found."
        });
    }

    if (job.status !== "completed") {
        return res.status(409).json({
            success: false,
            message: `Report is currently ${job.status}.`
        });
    }

    res.download(
        job.filePath,
        job.fileName,
        (error) => {
            if (error && !res.headersSent) {
                res.status(500).json({
                    success: false,
                    message: "Unable to download report."
                });
            }
        }
    );
});

export default router;