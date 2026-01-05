import { useState } from 'react';
import { SalesIntelligenceResponse } from '@/types/salesIntelligence';

const WEBHOOK_URL = 'https://orira.app.n8n.cloud/webhook/199778e0-deff-4006-8476-0c6c8c054237';

interface UseSalesIntelligenceReturn {
  data: SalesIntelligenceResponse | null;
  isLoading: boolean;
  error: string | null;
  search: (companyName: string) => Promise<void>;
  reset: () => void;
}

export function useSalesIntelligence(): UseSalesIntelligenceReturn {
  const [data, setData] = useState<SalesIntelligenceResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastSearch, setLastSearch] = useState<string>('');

  const search = async (companyName: string) => {
    setIsLoading(true);
    setError(null);
    setLastSearch(companyName);

    try {
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ companyName }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Request failed with status ${response.status}`);
      }

      const result = await response.json();

      // Validate the response structure
      if (!result.company || !result.decision_makers || !result.accessibility_intel || !result.outreach_strategy) {
        throw new Error('Invalid response structure from the API');
      }

      setData(result);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(message);
      setData(null);
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setData(null);
    setError(null);
    setLastSearch('');
  };

  const retry = () => {
    if (lastSearch) {
      search(lastSearch);
    }
  };

  return {
    data,
    isLoading,
    error,
    search,
    reset,
  };
}
