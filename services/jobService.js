import { randomUUID } from "crypto";
import { generateBookstorePDF } from "./pdfService.js";

// Store job information in memory
const jobs = new Map();

// Pending job queue
const jobQueue = [];

let isProcessing = false;

// Add a new report job
export function createReportJob() {
    const jobId = randomUUID();

    const job = {
        jobId,
        type: "BOOKSTORE_PDF_REPORT",
        status: "queued",
        createdAt: new Date().toISOString(),
        completedAt: null,
        fileName: null,
        downloadUrl: null,
        error: null
    };

    jobs.set(jobId, job);

    jobQueue.push(jobId);

    // Start processing asynchronously
    setImmediate(() => {
        processQueue();
    });

    return job;
}

// Process pending jobs one at a time
async function processQueue() {
    if (isProcessing) return;

    isProcessing = true;

    try {
        while (jobQueue.length > 0) {
            const jobId = jobQueue.shift();
            const job = jobs.get(jobId);

            if (!job) continue;

            try {
                job.status = "processing";

                const fileName = `bookstore-report-${jobId}.pdf`;

                const result = await generateBookstorePDF(fileName);

                job.status = "completed";
                job.completedAt = new Date().toISOString();
                job.fileName = result.fileName;
                job.filePath = result.filePath;
                job.totalBooks = result.totalBooks;
                job.downloadUrl =
                    `/api/reports/jobs/${jobId}/download`;

            } catch (error) {
                job.status = "failed";
                job.error = error.message;
                job.completedAt = new Date().toISOString();
            }
        }

    } finally {
        isProcessing = false;
    }
}

// Get job information
export function getReportJob(jobId) {
    return jobs.get(jobId) || null;
}

// Get all jobs
export function getAllReportJobs() {
    return Array.from(jobs.values()).map(job => {
        const { filePath, ...publicJob } = job;
        return publicJob;
    });
}