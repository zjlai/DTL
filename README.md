# DTL Search API

A TypeScript backend server for programmatically searching the Digital Theological Library website (https://libguides.thedtl.org/home) using Playwright headless browser.

## Features

- Programmatic search of DTL website
- RESTful API endpoints for different resource types
- Headless browser automation with Playwright
- TypeScript for type safety
- Express.js server with CORS support

## Installation

1. Clone the repository:
```bash
git clone https://github.com/zjlai/DTL.git
cd DTL
```

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npx playwright install
```

4. Copy environment file:
```bash
cp .env.example .env
```

## Usage

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm run build
npm start
```

The server will start on `http://localhost:3000`

## API Endpoints

### 1. Search for Books
**GET** `/api/search/books?query=<search_term>&limit=<number>`

Example:
```bash
curl "http://localhost:3000/api/search/books?query=systematic%20theology&limit=5"
```

### 2. Search for Articles
**GET** `/api/search/articles?query=<search_term>&limit=<number>`

Example:
```bash
curl "http://localhost:3000/api/search/articles?query=biblical%20studies&limit=10"
```

### 3. Search for Journals
**GET** `/api/search/journals?query=<search_term>&limit=<number>`

Example:
```bash
curl "http://localhost:3000/api/search/journals?query=theology&limit=5"
```

### 4. Search for Databases
**GET** `/api/search/databases?query=<search_term>&limit=<number>`

Example:
```bash
curl "http://localhost:3000/api/search/databases?query=theological&limit=5"
```

### 5. Search for Subject Guides
**GET** `/api/search/guides?query=<search_term>&limit=<number>`

Example:
```bash
curl "http://localhost:3000/api/search/guides?query=church%20history&limit=5"
```

### 6. General Search (POST)
**POST** `/api/search`

Request Body:
```json
{
  "query": "systematic theology",
  "searchType": "books",
  "limit": 10
}
```

Example:
```bash
curl -X POST http://localhost:3000/api/search \
  -H "Content-Type: application/json" \
  -d '{"query": "systematic theology", "searchType": "books", "limit": 5}'
```

### 7. Get Page Information
**GET** `/api/info?url=<page_url>`

Example:
```bash
curl "http://localhost:3000/api/info?url=https://libguides.thedtl.org/home"
```

## Response Format

All search endpoints return a JSON response in the following format:

```json
{
  "query": {
    "query": "systematic theology",
    "searchType": "books",
    "limit": 5
  },
  "results": [
    {
      "title": "Book Title",
      "url": "https://example.com/book",
      "description": "Book description...",
      "type": "books",
      "metadata": {
        "extractedAt": "2025-01-01T12:00:00.000Z",
        "selector": ".search-result"
      }
    }
  ],
  "totalResults": 25,
  "searchTime": 1500,
  "timestamp": "2025-01-01T12:00:00.000Z"
}
```

## Example Usage

### Using curl to search for a book title:

```bash
# Search for books about "Calvin"
curl "http://localhost:3000/api/search/books?query=Calvin&limit=3"

# Search for articles about "Reformed theology"
curl "http://localhost:3000/api/search/articles?query=Reformed%20theology&limit=5"

# General search with POST
curl -X POST http://localhost:3000/api/search \
  -H "Content-Type: application/json" \
  -d '{"query": "John Calvin", "searchType": "books", "limit": 10}'
```

### Using JavaScript/Node.js:

```javascript
// Search for books
const response = await fetch('http://localhost:3000/api/search/books?query=theology&limit=5');
const data = await response.json();
console.log(data.results);

// POST search
const response = await fetch('http://localhost:3000/api/search', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    query: 'systematic theology',
    searchType: 'books',
    limit: 10
  })
});
const data = await response.json();
console.log(data.results);
```

## Project Structure

```
src/
├── controllers/     # API controllers
├── services/        # Business logic (DTL scraper)
├── types/          # TypeScript type definitions
└── index.ts        # Main server file
```

## Environment Variables

- `PORT`: Server port (default: 3000)
- `NODE_ENV`: Environment (development/production)
- `DTL_BASE_URL`: Base URL for DTL website (default: https://libguides.thedtl.org)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

ISC License
