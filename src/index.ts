import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { SearchController } from './controllers/searchController';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
const searchController = new SearchController(process.env.DTL_BASE_URL);

app.use(cors());
app.use(express.json());

// Root endpoint with API documentation
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the DTL Search API',
    version: '1.0.0',
    endpoints: {
      'POST /api/search': 'General search with query in request body',
      'GET /api/search/books?query=<term>&limit=<number>': 'Search for books',
      'GET /api/search/articles?query=<term>&limit=<number>': 'Search for articles',
      'GET /api/search/journals?query=<term>&limit=<number>': 'Search for journals',
      'GET /api/search/databases?query=<term>&limit=<number>': 'Search for databases',
      'GET /api/search/guides?query=<term>&limit=<number>': 'Search for subject guides',
      'GET /api/info?url=<url>': 'Get page information'
    },
    examples: {
      searchBooks: 'GET /api/search/books?query=theology&limit=10',
      searchArticles: 'GET /api/search/articles?query=biblical studies',
      generalSearch: 'POST /api/search with body: {"query": "systematic theology", "searchType": "books", "limit": 5}'
    }
  });
});

// API Routes
app.post('/api/search', searchController.search.bind(searchController));
app.get('/api/search/books', searchController.searchBooks.bind(searchController));
app.get('/api/search/articles', searchController.searchArticles.bind(searchController));
app.get('/api/search/journals', searchController.searchJournals.bind(searchController));
app.get('/api/search/databases', searchController.searchDatabases.bind(searchController));
app.get('/api/search/guides', searchController.searchGuides.bind(searchController));
app.get('/api/info', searchController.getPageInfo.bind(searchController));

// Legacy routes for backward compatibility
app.post('/search', searchController.search.bind(searchController));
app.get('/search/books', searchController.searchBooks.bind(searchController));

app.listen(port, () => {
  console.log(`🚀 DTL Search API Server running at http://localhost:${port}`);
  console.log(`📖 API Documentation available at http://localhost:${port}`);
  console.log(`🔍 Example: http://localhost:${port}/api/search/books?query=theology&limit=5`);
});
