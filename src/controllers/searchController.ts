import { Request, Response } from 'express';
import { DTLScraper } from '../services/dtlScraper';
import { SearchQuery } from '../types';

export class SearchController {
  private scraper: DTLScraper;

  constructor(baseUrl?: string) {
    this.scraper = new DTLScraper(baseUrl);
  }

  async search(req: Request, res: Response): Promise<void> {
    const query: SearchQuery = req.body;

    if (!query.query || query.query.trim().length === 0) {
      res.status(400).json({ error: 'Search query is required' });
      return;
    }

    try {
      await this.scraper.initialize();
      const results = await this.scraper.search(query);
      res.json(results);
    } catch (error) {
      console.error('Search error:', error);
      res.status(500).json({ 
        error: 'Failed to perform search',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    } finally {
      await this.scraper.close();
    }
  }

  async searchBooks(req: Request, res: Response): Promise<void> {
    const { query, limit } = req.query;

    if (!query || typeof query !== 'string') {
      res.status(400).json({ error: 'Query parameter is required' });
      return;
    }

    try {
      await this.scraper.initialize();
      const results = await this.scraper.searchBooks(
        query, 
        limit ? parseInt(limit as string) : undefined
      );
      res.json(results);
    } catch (error) {
      console.error('Books search error:', error);
      res.status(500).json({ 
        error: 'Failed to search books',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    } finally {
      await this.scraper.close();
    }
  }

  async searchArticles(req: Request, res: Response): Promise<void> {
    const { query, limit } = req.query;

    if (!query || typeof query !== 'string') {
      res.status(400).json({ error: 'Query parameter is required' });
      return;
    }

    try {
      await this.scraper.initialize();
      const results = await this.scraper.searchArticles(
        query, 
        limit ? parseInt(limit as string) : undefined
      );
      res.json(results);
    } catch (error) {
      console.error('Articles search error:', error);
      res.status(500).json({ 
        error: 'Failed to search articles',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    } finally {
      await this.scraper.close();
    }
  }

  async searchJournals(req: Request, res: Response): Promise<void> {
    const { query, limit } = req.query;

    if (!query || typeof query !== 'string') {
      res.status(400).json({ error: 'Query parameter is required' });
      return;
    }

    try {
      await this.scraper.initialize();
      const results = await this.scraper.searchJournals(
        query, 
        limit ? parseInt(limit as string) : undefined
      );
      res.json(results);
    } catch (error) {
      console.error('Journals search error:', error);
      res.status(500).json({ 
        error: 'Failed to search journals',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    } finally {
      await this.scraper.close();
    }
  }

  async searchDatabases(req: Request, res: Response): Promise<void> {
    const { query, limit } = req.query;

    if (!query || typeof query !== 'string') {
      res.status(400).json({ error: 'Query parameter is required' });
      return;
    }

    try {
      await this.scraper.initialize();
      const results = await this.scraper.searchDatabases(
        query, 
        limit ? parseInt(limit as string) : undefined
      );
      res.json(results);
    } catch (error) {
      console.error('Databases search error:', error);
      res.status(500).json({ 
        error: 'Failed to search databases',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    } finally {
      await this.scraper.close();
    }
  }

  async searchGuides(req: Request, res: Response): Promise<void> {
    const { query, limit } = req.query;

    if (!query || typeof query !== 'string') {
      res.status(400).json({ error: 'Query parameter is required' });
      return;
    }

    try {
      await this.scraper.initialize();
      const results = await this.scraper.searchGuides(
        query, 
        limit ? parseInt(limit as string) : undefined
      );
      res.json(results);
    } catch (error) {
      console.error('Guides search error:', error);
      res.status(500).json({ 
        error: 'Failed to search guides',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    } finally {
      await this.scraper.close();
    }
  }

  async getPageInfo(req: Request, res: Response): Promise<void> {
    const { url } = req.query;

    try {
      await this.scraper.initialize();
      const pageInfo = await this.scraper.getPageInfo(url as string);
      res.json(pageInfo);
    } catch (error) {
      console.error('Page info error:', error);
      res.status(500).json({ 
        error: 'Failed to get page information',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    } finally {
      await this.scraper.close();
    }
  }
}
