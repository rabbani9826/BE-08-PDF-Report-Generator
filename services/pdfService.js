import { chromium } from "playwright";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

import { getBookstoreReport } from "./reportService.js";
import { generateReportHTML } from "../templates/reportTemplate.js";

const __filename = fileURLToPath(
    import.meta.url);
const __dirname = path.dirname(__filename);

export async function generateBookstorePDF() {

    let browser;

    try {
        // Get SQL report data
        const report = getBookstoreReport();

        // Generate HTML
        const html = generateReportHTML(report);

        // Create reports directory
        const reportsDir = path.join(__dirname, "../reports");

        await fs.mkdir(reportsDir, { recursive: true });

        const pdfPath = path.join(
            reportsDir,
            "bookstore-report.pdf"
        );

        // Launch Chromium
        browser = await chromium.launch({
            headless: true
        });

        const page = await browser.newPage({
            format: "A4"
        });

        // Load HTML
        await page.setContent(html, {
            waitUntil: "load"
        });

        // Generate PDF
        await page.pdf({
            path: pdfPath,
            format: "A4",
            printBackground: true,
            margin: {
                top: "18mm",
                bottom: "18mm",
                left: "18mm",
                right: "18mm"
            }
        });

        return {
            success: true,
            filePath: pdfPath,
            fileName: "bookstore-report.pdf",
            totalBooks: report.summary.total_books
        };

    } finally {
        if (browser) {
            await browser.close();
        }
    }
}