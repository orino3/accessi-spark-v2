import { useState } from 'react';
import { SalesIntelligenceResponse } from '@/types/salesIntelligence';
import { DebugLog } from '@/components/DebugPanel';

const WEBHOOK_URL = 'https://orira.app.n8n.cloud/webhook/199778e0-deff-4006-8476-0c6c8c054237';

interface UseSalesIntelligenceReturn {
  data: SalesIntelligenceResponse | null;
  isLoading: boolean;
  error: string | null;
  search: (companyName: string) => Promise<void>;
  reset: () => void;
  debugLogs: DebugLog[];
  clearDebugLogs: () => void;
  lastSearch: string;
}

export function useSalesIntelligence(): UseSalesIntelligenceReturn {
  const [data, setData] = useState<SalesIntelligenceResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastSearch, setLastSearch] = useState<string>('');
  const [debugLogs, setDebugLogs] = useState<DebugLog[]>([]);

  const addLog = (type: DebugLog['type'], message: string, data?: unknown) => {
    setDebugLogs(prev => [...prev, { timestamp: new Date(), type, message, data }]);
  };

  const clearDebugLogs = () => setDebugLogs([]);

  const search = async (companyName: string) => {
    setIsLoading(true);
    setError(null);
    setLastSearch(companyName);

    const requestBody = { companyName };
    addLog('info', `Starting search for: ${companyName}`);
    addLog('request', `POST ${WEBHOOK_URL}`, requestBody);

    try {
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      addLog('info', `Response status: ${response.status} ${response.statusText}`);

      const responseText = await response.text();
      addLog('response', 'Raw response text', responseText);

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      let result: unknown;
      try {
        result = JSON.parse(responseText);
        addLog('info', 'Parsed JSON response', result);
      } catch (parseErr) {
        addLog('error', 'Failed to parse JSON', { error: String(parseErr), text: responseText });
        throw new Error('Invalid JSON response from API');
      }

      // If result is an array (n8n sometimes returns array), take first item
      let unwrapped = result;
      if (Array.isArray(result)) {
        unwrapped = result[0];
      }
      // Check for n8n .json wrapper
      const actualData = (unwrapped as { json?: unknown })?.json ?? unwrapped;
      addLog('info', 'Extracted data (after checking for .json wrapper)', actualData);

      // Validate the response structure
      if (!actualData || typeof actualData !== 'object') {
        addLog('error', 'Response data is null or not an object', actualData);
        throw new Error('Invalid response: data is null or not an object');
      }

      const typedData = actualData as Record<string, unknown>;
      if (!typedData.company || !typedData.decision_makers || !typedData.accessibility_intel || !typedData.outreach_strategy) {
        addLog('error', 'Missing required fields in response', {
          hasCompany: !!typedData.company,
          hasDecisionMakers: !!typedData.decision_makers,
          hasAccessibilityIntel: !!typedData.accessibility_intel,
          hasOutreachStrategy: !!typedData.outreach_strategy,
          keys: Object.keys(typedData)
        });
        throw new Error('Invalid response structure from the API');
      }

      addLog('info', '✅ Valid response received!', typedData);
      setData(typedData as unknown as SalesIntelligenceResponse);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'An unexpected error occurred';
      addLog('error', `Search failed: ${message}`, err);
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

  return {
    data,
    isLoading,
    error,
    search,
    reset,
    debugLogs,
    clearDebugLogs,
    lastSearch,
  };
}
