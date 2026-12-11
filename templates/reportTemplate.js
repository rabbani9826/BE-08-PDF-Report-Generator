function escapeHTML(value) {
    return String(value == null ? "" : value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}


export function generateReportHTML(report) {
    const summary = report.summary;

    const topBooks = report.top_books.map((book, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${escapeHTML(book.title)}</td>
            <td>£${Number(book.price_gbp).toFixed(2)}</td>
            <td>${escapeHTML(book.rating_text)}</td>
            <td>${escapeHTML(book.availability_text)}</td>
        </tr>
    `).join("");

    const ratings = report.rating_distribution.map(item => `
        <tr>
            <td>${escapeHTML(item.rating)}</td>
            <td>${item.book_count}</td>
        </tr>
    `).join("");

    const availability = report.availability.map(item => `
        <tr>
            <td>${escapeHTML(item.status)}</td>
            <td>${item.book_count}</td>
        </tr>
    `).join("");

    const categories = report.price_categories.map(item => `
        <tr>
            <td>${escapeHTML(item.price_range)}</td>
            <td>${item.book_count}</td>
        </tr>
    `).join("");

    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <title>Bookstore Analytics Report</title>

        <style>
            @page {
                size: A4;
                margin: 18mm;
            }

            * {
                box-sizing: border-box;
            }

            body {
                font-family: Arial, sans-serif;
                color: #263445;
                margin: 0;
                line-height: 1.5;
                font-size: 12px;
            }

            .header {
                background: #172554;
                color: white;
                padding: 28px;
                border-radius: 10px;
                margin-bottom: 25px;
            }

            .header h1 {
                font-size: 26px;
                margin: 0 0 8px;
            }

            .header p {
                margin: 4px 0;
                color: #dbeafe;
            }

            h2 {
                color: #172554;
                font-size: 17px;
                margin-top: 25px;
                border-bottom: 2px solid #dbeafe;
                padding-bottom: 7px;
            }

            .cards {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 12px;
                margin-top: 15px;
            }

            .card {
                border: 1px solid #dbe3ed;
                border-radius: 8px;
                padding: 15px;
                background: #f8fafc;
            }

            .card p {
                margin: 0;
                color: #64748b;
                font-size: 11px;
            }

            .card h3 {
                margin: 7px 0 0;
                font-size: 22px;
                color: #172554;
            }

            table {
                width: 100%;
                border-collapse: collapse;
                margin-top: 12px;
                font-size: 11px;
            }

            th {
                background: #172554;
                color: white;
                text-align: left;
            }

            th, td {
                padding: 9px;
                border: 1px solid #dbe3ed;
            }

            tr:nth-child(even) {
                background: #f8fafc;
            }

            .footer {
                margin-top: 35px;
                padding-top: 12px;
                border-top: 1px solid #dbe3ed;
                text-align: center;
                color: #64748b;
                font-size: 10px;
            }

            .note {
                background: #eff6ff;
                padding: 12px;
                border-left: 4px solid #2563eb;
                margin-top: 15px;
            }
        </style>
    </head>

    <body>

        <div class="header">
            <h1>Bookstore Analytics Report</h1>
            <p>BE-08 | Backend AI Engineering</p>
            <p>Generated: ${escapeHTML(report.generated_at)}</p>
            <p>Data source: BE-05 Bookstore Scraper</p>
        </div>

        <h2>1. Executive Summary</h2>

        <div class="cards">
            <div class="card">
                <p>Total Books</p>
                <h3>${summary.total_books}</h3>
            </div>

            <div class="card">
                <p>Average Price</p>
                <h3>£${Number(summary.average_price).toFixed(2)}</h3>
            </div>

            <div class="card">
                <p>Minimum Price</p>
                <h3>£${Number(summary.minimum_price).toFixed(2)}</h3>
            </div>

            <div class="card">
                <p>Maximum Price</p>
                <h3>£${Number(summary.maximum_price).toFixed(2)}</h3>
            </div>
        </div>

        <div class="note">
            <strong>Total Catalogue Value:</strong>
            £${Number(summary.total_catalogue_value).toFixed(2)}
        </div>

        <h2>2. Top 5 Expensive Books</h2>

        <table>
            <thead>
                <tr>
                    <th>#</th>
                    <th>Book Title</th>
                    <th>Price</th>
                    <th>Rating</th>
                    <th>Availability</th>
                </tr>
            </thead>
            <tbody>
                ${topBooks}
            </tbody>
        </table>

        <h2>3. Rating Distribution</h2>

        <table>
            <thead>
                <tr>
                    <th>Rating</th>
                    <th>Number of Books</th>
                </tr>
            </thead>
            <tbody>
                ${ratings}
            </tbody>
        </table>

        <h2>4. Book Availability</h2>

        <table>
            <thead>
                <tr>
                    <th>Status</th>
                    <th>Number of Books</th>
                </tr>
            </thead>
            <tbody>
                ${availability}
            </tbody>
        </table>

        <h2>5. Price Category Analysis</h2>

        <table>
            <thead>
                <tr>
                    <th>Price Range</th>
                    <th>Number of Books</th>
                </tr>
            </thead>
            <tbody>
                ${categories}
            </tbody>
        </table>

        <div class="footer">
            BE-08 PDF Report Generator |
            Generated using Node.js, SQLite and Playwright
        </div>

    </body>
    </html>
    `;
}