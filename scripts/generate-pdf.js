import { generateBookstorePDF } from "../services/pdfService.js";
import db from "../database/database.js";

try {
    console.log("\nStarting PDF generation...\n");

    const result = await generateBookstorePDF();

    console.log("================================");
    console.log("PDF GENERATION SUCCESSFUL");
    console.log("================================");

    console.log("File:", result.fileName);
    console.log("Total books:", result.totalBooks);
    console.log("Location:", result.filePath);

    console.log("\nPDF report created successfully!");

} catch (error) {
    console.error("PDF generation failed:", error.message);
    process.exitCode = 1;

} finally {
    db.close();
}