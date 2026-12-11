import { chromium } from "playwright";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

import { getBookstoreReport } from "./reportService.js";
import { generateReportHTML } from "../templates/reportTemplate.js";

const __filename = fileURLToPath(
    import.meta.url);
const __dirname = path.dirname(__filename);

export async function generateBookstorePDF(
    fileName = "bookstore-report.pdf"
) {
    let browser;

    try {
        const report = getBookstoreReport();
        const html = generateReportHTML(report);

        const reportsDir = path.join(__dirname, "../reports");

        await fs.mkdir(reportsDir, { recursive: true });

        // Only allow a simple PDF filename
        if (
            typeof fileName !== "string" ||
            !/^[a-zA-Z0-9_-]+\.pdf$/.test(fileName)
        ) {
            throw new Error("Invalid PDF filename.");
        }

        const pdfPath = path.join(reportsDir, fileName);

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
            fileName,
            totalBooks: report.summary.total_books
        };

    } finally {
        if (browser) {
            await browser.close();
        }
    }
}