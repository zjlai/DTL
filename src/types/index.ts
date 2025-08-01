export interface SearchQuery {
  query: string;
  searchType?: 'books' | 'articles' | 'journals' | 'databases' | 'guides';
  limit?: number;
}

export interface SearchResult {
  title: string;
  url?: string;
  description?: string;
  type: string;
  metadata?: Record<string, any>;
}

export interface SearchResponse {
  query: SearchQuery;
  results: SearchResult[];
  totalResults: number;
  searchTime: number;
  timestamp: string;
}

export interface DTLPageInfo {
  title: string;
  url: string;
  searchBoxPresent: boolean;
  categories: string[];
}
