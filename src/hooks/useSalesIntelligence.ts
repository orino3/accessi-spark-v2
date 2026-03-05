import { useState, useRef } from 'react';
import { SalesIntelligenceResponse } from '@/types/salesIntelligence';
import { DebugLog } from '@/components/DebugPanel';

const WEBHOOK_URL = 'https://orira.app.n8n.cloud/webhook/4a150896-179b-462d-afc8-d7f84f1caffe';
const RESULTS_URL = 'https://orira.app.n8n.cloud/webhook/05dc5461-2602-4a67-8b47-9ade1a228028';
const POLL_INTERVAL = 5000;
const MAX_POLL_TIME = 300000; // 5 minutes max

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
  const abortRef = useRef<AbortController | null>(null);

  const addLog = (type: DebugLog['type'], message: string, data?: unknown) => {
    setDebugLogs(prev => [...prev, { timestamp: new Date(), type, message, data }]);
  };

  const clearDebugLogs = () => setDebugLogs([]);

  const pollForResults = async (requestId: string): Promise<Record<string, unknown>> => {
    const startTime = Date.now();

    while (Date.now() - startTime < MAX_POLL_TIME) {
      await new Promise(resolve => setTimeout(resolve, POLL_INTERVAL));

      if (abortRef.current?.signal.aborted) {
        throw new Error('Search cancelled');
      }

      addLog('info', `Polling for results (${Math.round((Date.now() - startTime) / 1000)}s elapsed)...`);

      try {
        const pollResponse = await fetch(`${RESULTS_URL}?request_id=${requestId}`, {
          signal: abortRef.current?.signal,
        });
        const pollText = await pollResponse.text();

        let pollResult: { status?: string; data?: unknown };
        try {
          pollResult = JSON.parse(pollText);
        } catch {
          addLog('info', 'Poll returned non-JSON, retrying...');
          continue;
        }

        // Handle n8n array/json wrapper
        let unwrapped: unknown = pollResult;
        if (Array.isArray(pollResult)) unwrapped = pollResult[0];
        const actual = (unwrapped as { json?: unknown })?.json ?? unwrapped;
        const typed = actual as { status?: string; data?: unknown };

        if (typed.status === 'complete' && typed.data) {
          addLog('info', 'Results received!', typed.data);
          return typed.data as Record<string, unknown>;
        }

        if (typed.status === 'error') {
          throw new Error((typed as { message?: string }).message || 'Workflow error');
        }

        addLog('info', 'Still processing...');
      } catch (err) {
        if ((err as Error).name === 'AbortError') throw new Error('Search cancelled');
        addLog('info', `Poll attempt failed: ${(err as Error).message}, retrying...`);
      }
    }

    throw new Error('Research timed out after 5 minutes. Please try again.');
  };

  const processResult = (actualData: Record<string, unknown>) => {
    if (!actualData.company || !actualData.decision_makers || !actualData.accessibility_intel || !actualData.outreach_strategy) {
      addLog('error', 'Missing required fields in response', {
        hasCompany: !!actualData.company,
        hasDecisionMakers: !!actualData.decision_makers,
        hasAccessibilityIntel: !!actualData.accessibility_intel,
        hasOutreachStrategy: !!actualData.outreach_strategy,
        keys: Object.keys(actualData)
      });
      throw new Error('Invalid response structure from the API');
    }

    // Normalize new optional fields for backward compatibility
    const strategy = actualData.outreach_strategy as Record<string, unknown>;
    if (!strategy.recommended_product) strategy.recommended_product = undefined;
    if (!strategy.urgency_reasoning) strategy.urgency_reasoning = undefined;
    if (!strategy.per_person_strategy) strategy.per_person_strategy = undefined;
    if (!strategy.objection_prep) strategy.objection_prep = undefined;

    const makers = actualData.decision_makers as Record<string, unknown>[];
    if (Array.isArray(makers)) {
      makers.forEach((dm) => {
        if (!dm.accessibility_mentions) dm.accessibility_mentions = undefined;
        if (!dm.outreach_angle) dm.outreach_angle = undefined;
        if (dm.priority === undefined || dm.priority === null) dm.priority = undefined;
      });
    }

    return actualData;
  };

  const search = async (companyName: string) => {
    // Cancel any in-flight request
    abortRef.current?.abort();
    abortRef.current = new AbortController();

    setIsLoading(true);
    setError(null);
    setLastSearch(companyName);

    const requestId = crypto.randomUUID();
    const requestBody = { companyName, request_id: requestId };
    addLog('info', `Starting search for: ${companyName} (request_id: ${requestId})`);
    addLog('request', `POST ${WEBHOOK_URL}`, requestBody);

    try {
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
        signal: abortRef.current.signal,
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
      } catch {
        addLog('error', 'Failed to parse JSON', { text: responseText });
        throw new Error('Invalid JSON response from API');
      }

      // Unwrap n8n wrappers
      let unwrapped = result;
      if (Array.isArray(result)) unwrapped = result[0];
      const actualData = ((unwrapped as { json?: unknown })?.json ?? unwrapped) as Record<string, unknown>;

      // Check if this is an async response (v2) or a direct result (v1 backward compat)
      if (actualData.status === 'processing' && actualData.request_id) {
        addLog('info', 'Async mode - polling for results...');
        const pollRequestId = actualData.request_id as string;
        const finalData = await pollForResults(pollRequestId);
        const validated = processResult(finalData);
        addLog('info', 'Valid response received!', validated);
        setData(validated as unknown as SalesIntelligenceResponse);
      } else if (actualData.company && actualData.decision_makers) {
        // Direct response (v1 backward compat)
        const validated = processResult(actualData);
        addLog('info', 'Valid response received! (sync mode)', validated);
        setData(validated as unknown as SalesIntelligenceResponse);
      } else {
        addLog('error', 'Unexpected response format', actualData);
        throw new Error('Unexpected response format from the API');
      }
    } catch (err) {
      if ((err as Error).name === 'AbortError') return;
      const message = err instanceof Error ? err.message : 'An unexpected error occurred';
      addLog('error', `Search failed: ${message}`, err);
      setError(message);
      setData(null);
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    abortRef.current?.abort();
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
