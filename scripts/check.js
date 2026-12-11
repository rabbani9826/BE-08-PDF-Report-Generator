import db from "../database/database.js";

console.log("\n====== BOOKSTORE DATABASE REPORT ======\n");

// Total books
const total = db.prepare(`
    SELECT COUNT(*) AS total FROM books
`).get();

// Average price
const average = db.prepare(`
    SELECT ROUND(AVG(price_gbp), 2) AS average_price
    FROM books
`).get();

// Highest price
const highest = db.prepare(`
    SELECT title, price_gbp
    FROM books
    ORDER BY price_gbp DESC
    LIMIT 1
`).get();

// Lowest price
const lowest = db.prepare(`
    SELECT title, price_gbp
    FROM books
    ORDER BY price_gbp ASC
    LIMIT 1
`).get();

// Rating distribution
const ratings = db.prepare(`
    SELECT rating_text, COUNT(*) AS count
    FROM books
    GROUP BY rating_text
    ORDER BY count DESC
`).all();

console.log("Total books:", total.total);
console.log("Average price: £" + average.average_price);

console.log("\nMost expensive book:");
console.log(highest);

console.log("\nLeast expensive book:");
console.log(lowest);

console.log("\nRating distribution:");
console.table(ratings);

console.log("\n======================================");

db.close();