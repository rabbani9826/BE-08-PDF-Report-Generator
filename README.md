# BE-08 – PDF Report Generator

A backend application built using Node.js and Express.js that generates professional PDF analytics reports from bookstore data stored in an SQLite database.

## Project Overview

The PDF Report Generator processes bookstore records, calculates analytical statistics, and generates downloadable PDF reports using Playwright.

The application supports asynchronous report generation and job-status tracking through REST API endpoints.

## Features

- SQLite database integration
- Import 60 bookstore records from JSON
- Book analytics and statistical calculations
- Average, minimum, and maximum price calculations
- Top 5 most expensive books
- Book rating distribution
- Book availability analysis
- Price category analysis
- Automated PDF report generation using Playwright
- REST API endpoints
- Asynchronous PDF generation jobs
- Job status tracking
- PDF report download endpoint

## Technologies Used

- Node.js
- Express.js
- JavaScript
- SQLite
- better-sqlite3
- Playwright
- dotenv

## Project Structure

```text
BE-08-PDF-Report-Generator/
│
├── data/
│   └── books.json
│
├── database/
│   ├── database.js
│   └── books.db
│
├── reports/
│
├── routes/
│   └── reportRoutes.js
│
├── scripts/
│   ├── seed.js
│   ├── check.js
│   ├── test-report.js
│   └── generate-pdf.js
│
├── services/
│   ├── jobService.js
│   ├── pdfService.js
│   └── reportService.js
│
├── templates/
│   └── reportTemplate.js
│
├── server.js
├── package.json
├── package-lock.json
└── .gitignore
```

## Installation

Clone the repository:

```bash
git clone https://github.com/rabbani9826/BE-08-PDF-Report-Generator.git
```

Navigate into the project:

```bash
cd BE-08-PDF-Report-Generator
```

Install dependencies:

```bash
npm install
```

Install the Playwright browser if required:

```bash
npx playwright install chromium
```

## Running the Project

Start the development server:

```bash
npm run dev
```

The server runs at:

```text
http://localhost:3000
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check API status |
| GET | `/api/reports/data` | Retrieve analytics data |
| POST | `/api/reports/generate` | Generate PDF report |
| GET | `/api/reports/jobs` | List report jobs |
| GET | `/api/reports/jobs/:jobId` | Check job status |
| GET | `/api/reports/jobs/:jobId/download` | Download generated PDF |

## Database Import

Import the bookstore dataset:

```bash
node scripts/seed.js
```

Run the analytics report:

```bash
node scripts/check.js
```

## Generate PDF Report

```bash
node scripts/generate-pdf.js
```

Generated PDF reports are saved in the `reports/` directory.

## Sample Output

**Bookstore Analytics Report**

- Total Books: 60
- Average Price: £35.00
- Minimum Price: £12.84
- Maximum Price: £57.31
- Total Catalogue Value: £2100.16

## Testing

The report data can be tested using:

```bash
node scripts/test-report.js
```

API endpoints can also be tested using Thunder Client.

## GitHub Repository

https://github.com/rabbani9826/BE-08-PDF-Report-Generator

## Internship

**Program:** FlyRank Backend Internship

**Assignment:** BE-08 – PDF Report Generator

**Project Status:** Completed

---

Developed as part of the FlyRank Backend Internship program.