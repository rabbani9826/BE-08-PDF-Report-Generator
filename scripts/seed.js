import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import db from "../database/database.js";

const __filename = fileURLToPath(
    import.meta.url);
const __dirname = path.dirname(__filename);

const booksPath = path.join(__dirname, "../data/books.json");

try {
    // Check dataset
    if (!fs.existsSync(booksPath)) {
        throw new Error("data/books.json not found. Check the filename.");
    }

    // Read JSON
    const books = JSON.parse(
        fs.readFileSync(booksPath, "utf-8")
    );

    if (!Array.isArray(books) || books.length === 0) {
        throw new Error("Dataset is empty or invalid.");
    }

    console.log(`Found ${books.length} books.`);

    // Prepare SQL statement
    const insertBook = db.prepare(`
        INSERT INTO books (
            title,
            product_url,
            price_text,
            price_gbp,
            availability_text,
            rating_text,
            description,
            source_page,
            fetched_at
        )
        VALUES (
            @title,
            @product_url,
            @price_text,
            @price_gbp,
            @availability_text,
            @rating_text,
            @description,
            @source_page,
            @fetched_at
        )
    `);

    // Database transaction
    const importBooks = db.transaction((records) => {
        db.prepare("DELETE FROM books").run();

        for (const book of records) {
            if (!book.title ||
                !book.product_url ||
                typeof book.price_gbp !== "number"
            ) {
                throw new Error(
                    `Invalid book record: ${book.title || "Unknown"}`
                );
            }

            insertBook.run({
                title: book.title,
                product_url: book.product_url,
                price_text: book.price_text || null,
                price_gbp: book.price_gbp,
                availability_text: book.availability_text || null,
                rating_text: book.rating_text || null,
                description: book.description || null,
                source_page: book.source_page || null,
                fetched_at: book.fetched_at || null
            });
        }
    });

    importBooks(books);

    const result = db.prepare(
        "SELECT COUNT(*) AS total FROM books"
    ).get();

    console.log("\n================================");
    console.log("BOOKSTORE DATABASE IMPORT");
    console.log("================================");
    console.log(`Records imported: ${result.total}`);
    console.log("Import status: SUCCESS");
    console.log("================================");

} catch (error) {
    console.error("\nIMPORT FAILED:", error.message);
    process.exitCode = 1;

} finally {
    db.close();
}