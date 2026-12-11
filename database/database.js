import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(
    import.meta.url);
const __dirname = path.dirname(__filename);

// Database location
const dbPath = path.join(__dirname, "books.db");

// Connect to SQLite
const db = new Database(dbPath);

// Enable foreign keys
db.pragma("foreign_keys = ON");

// Create books table
db.exec(`
    CREATE TABLE IF NOT EXISTS books (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        product_url TEXT NOT NULL UNIQUE,
        price_text TEXT,
        price_gbp REAL NOT NULL,
        availability_text TEXT,
        rating_text TEXT,
        description TEXT,
        source_page TEXT,
        fetched_at TEXT
    );
`);

console.log("SQLite database connected successfully.");

export default db;