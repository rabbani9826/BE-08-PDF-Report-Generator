import db from "../database/database.js";

export function getBookstoreReport() {

    // 1. Overall statistics
    const summary = db.prepare(`
        SELECT
            COUNT(*) AS total_books,
            ROUND(AVG(price_gbp), 2) AS average_price,
            ROUND(MIN(price_gbp), 2) AS minimum_price,
            ROUND(MAX(price_gbp), 2) AS maximum_price,
            ROUND(SUM(price_gbp), 2) AS total_catalogue_value
        FROM books
    `).get();

    // 2. Top 5 expensive books
    const topBooks = db.prepare(`
        SELECT
            title,
            price_gbp,
            rating_text,
            availability_text
        FROM books
        ORDER BY price_gbp DESC
        LIMIT 5
    `).all();

    // 3. Rating distribution
    const ratingDistribution = db.prepare(`
        SELECT
            rating_text AS rating,
            COUNT(*) AS book_count
        FROM books
        GROUP BY rating_text
        ORDER BY
            CASE rating_text
                WHEN 'One' THEN 1
                WHEN 'Two' THEN 2
                WHEN 'Three' THEN 3
                WHEN 'Four' THEN 4
                WHEN 'Five' THEN 5
                ELSE 6
            END
    `).all();

    // 4. Availability statistics
    const availability = db.prepare(`
        SELECT
            CASE
                WHEN availability_text LIKE '%In stock%'
                THEN 'In Stock'
                ELSE 'Out of Stock'
            END AS status,
            COUNT(*) AS book_count
        FROM books
        GROUP BY status
    `).all();

    // 5. Price categories
    const priceCategories = db.prepare(`
        SELECT
            CASE
                WHEN price_gbp < 20 THEN 'Under £20'
                WHEN price_gbp < 40 THEN '£20 - £39.99'
                WHEN price_gbp < 60 THEN '£40 - £59.99'
                ELSE '£60 and above'
            END AS price_range,
            COUNT(*) AS book_count
        FROM books
        GROUP BY price_range
        ORDER BY MIN(price_gbp)
    `).all();

    // 6. Return complete report data
    return {
        report_title: "Bookstore Analytics Report",
        generated_at: new Date().toISOString(),
        summary,
        top_books: topBooks,
        rating_distribution: ratingDistribution,
        availability,
        price_categories: priceCategories
    };
}