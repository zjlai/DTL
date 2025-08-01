import { chromium, Browser, Page } from 'playwright';
import { SearchQuery, SearchResult, SearchResponse, DTLPageInfo } from '../types';

export class DTLScraper {
  private browser: Browser | null = null;
  private baseUrl: string;

  constructor(baseUrl: string = 'https://libguides.thedtl.org') {
    this.baseUrl = baseUrl;
  }

  async initialize(): Promise<void> {
    this.browser = await chromium.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
  }

  async close(): Promise<void> {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
    }
  }

  async getPageInfo(url: string = `${this.baseUrl}/home`): Promise<DTLPageInfo> {
    if (!this.browser) {
      throw new Error('Browser not initialized. Call initialize() first.');
    }

    const page = await this.browser.newPage();
    
    try {
      await page.goto(url, { waitUntil: 'networkidle' });
      
      const title = await page.title();
      const searchBoxPresent = await page.locator('input[type="search"], input[name*="search"], #search').count() > 0;
      
      // Extract category links/sections
      const categories = await page.locator('a[href*="subject"], .subject-guide, .category').allTextContents();
      
      return {
        title,
        url,
        searchBoxPresent,
        categories: categories.filter(cat => cat.trim().length > 0)
      };
    } finally {
      await page.close();
    }
  }

  async search(searchQuery: SearchQuery): Promise<SearchResponse> {
    if (!this.browser) {
      throw new Error('Browser not initialized. Call initialize() first.');
    }

    const startTime = Date.now();
    const page = await this.browser.newPage();
    
    try {
      // Navigate to the DTL home page
      await page.goto(`${this.baseUrl}/home`, { waitUntil: 'networkidle' });
      
      // Look for search input - try multiple possible selectors
      const searchSelectors = [
        'input[type="search"]',
        'input[name*="search"]',
        '#search',
        '.search-input',
        '[placeholder*="search" i]'
      ];
      
      let searchInput = null;
      for (const selector of searchSelectors) {
        const element = page.locator(selector);
        if (await element.count() > 0) {
          searchInput = element.first();
          break;
        }
      }
      
      if (!searchInput) {
        throw new Error('Search input not found on the page');
      }
      
      // Perform the search
      await searchInput.fill(searchQuery.query);
      await searchInput.press('Enter');
      
      // Wait for results to load
      await page.waitForTimeout(2000);
      
      // Extract search results
      const results: SearchResult[] = await this.extractSearchResults(page, searchQuery.searchType);
      
      const searchTime = Date.now() - startTime;
      
      return {
        query: searchQuery,
        results: searchQuery.limit ? results.slice(0, searchQuery.limit) : results,
        totalResults: results.length,
        searchTime,
        timestamp: new Date().toISOString()
      };
      
    } finally {
      await page.close();
    }
  }

  private async extractSearchResults(page: Page, searchType?: string): Promise<SearchResult[]> {
    const results: SearchResult[] = [];
    
    // Common selectors for search results
    const resultSelectors = [
      '.search-result',
      '.result-item',
      '.search-item',
      'article',
      '.list-item',
      '.resource-item'
    ];
    
    for (const selector of resultSelectors) {
      const elements = page.locator(selector);
      const count = await elements.count();
      
      if (count > 0) {
        for (let i = 0; i < count; i++) {
          const element = elements.nth(i);
          
          try {
            const title = await element.locator('h1, h2, h3, h4, .title, a').first().textContent() || '';
            const link = await element.locator('a').first().getAttribute('href');
            const description = await element.locator('p, .description, .summary').first().textContent();
            
            if (title.trim()) {
              results.push({
                title: title.trim(),
                url: link ? (link.startsWith('http') ? link : `${this.baseUrl}${link}`) : undefined,
                description: description?.trim(),
                type: searchType || 'general',
                metadata: {
                  extractedAt: new Date().toISOString(),
                  selector: selector
                }
              });
            }
          } catch (error) {
            // Skip this result if we can't extract data
            continue;
          }
        }
        
        // If we found results with this selector, break
        if (results.length > 0) break;
      }
    }
    
    return results;
  }

  async searchBooks(query: string, limit?: number): Promise<SearchResponse> {
    return this.search({ query, searchType: 'books', limit });
  }

  async searchArticles(query: string, limit?: number): Promise<SearchResponse> {
    return this.search({ query, searchType: 'articles', limit });
  }

  async searchJournals(query: string, limit?: number): Promise<SearchResponse> {
    return this.search({ query, searchType: 'journals', limit });
  }

  async searchDatabases(query: string, limit?: number): Promise<SearchResponse> {
    return this.search({ query, searchType: 'databases', limit });
  }

  async searchGuides(query: string, limit?: number): Promise<SearchResponse> {
    return this.search({ query, searchType: 'guides', limit });
  }
}
