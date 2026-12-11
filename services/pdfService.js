import { chromium } from "playwright";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

import { getBookstoreReport } from "./reportService.js";
import { generateReportHTML } from "../templates/reportTemplate.js";

const __filename = fileURLToPath(
    import.meta.url);
const __dirname = path.dirname(__filename);

export async function generateBookstorePDF(fileName) {
    let browser;

    try {
        const report = getBookstoreReport();
        const html = generateReportHTML(report);

        // Use Render PDF directory or local reports folder
        const reportsDir = process.env.PDF_DIR ?
            path.resolve(process.env.PDF_DIR) :
            path.join(__dirname, "../reports");

        await fs.mkdir(reportsDir, { recursive: true });

        // Unique PDF filename for each job
        const safeFileName = fileName || "bookstore-report.pdf";
        const pdfPath = path.join(reportsDir, safeFileName);

        browser = await chromium.launch({
            headless: true
        });

        const page = await browser.newPage();

        await page.setContent(html, {
            waitUntil: "load"
        });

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
            fileName: safeFileName,
            totalBooks: report.summary.total_books
        };

    } finally {
        if (browser) {
            await browser.close();
        }
    }
}