import { getBookstoreReport } from "../services/reportService.js";
import db from "../database/database.js";

try {
    const report = getBookstoreReport();

    console.log("\n================================");
    console.log("BOOKSTORE ANALYTICS REPORT");
    console.log("================================");

    console.log("\nOVERALL STATISTICS");
    console.table([report.summary]);

    console.log("\nTOP 5 EXPENSIVE BOOKS");
    console.table(report.top_books);

    console.log("\nRATING DISTRIBUTION");
    console.table(report.rating_distribution);

    console.log("\nBOOK AVAILABILITY");
    console.table(report.availability);

    console.log("\nPRICE CATEGORIES");
    console.table(report.price_categories);

    console.log("\nGenerated at:", report.generated_at);

    console.log("\nREPORT DATA GENERATED SUCCESSFULLY!");

} catch (error) {
    console.error("Report generation failed:", error.message);
    process.exitCode = 1;

} finally {
    db.close();
}