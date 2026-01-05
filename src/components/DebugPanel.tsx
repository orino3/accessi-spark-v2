import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import { useState } from 'react';

interface DebugPanelProps {
  logs: DebugLog[];
  onClear: () => void;
}

export interface DebugLog {
  timestamp: Date;
  type: 'request' | 'response' | 'error' | 'info';
  message: string;
  data?: unknown;
}

export function DebugPanel({ logs, onClear }: DebugPanelProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  if (isCollapsed) {
    return (
      <Button 
        variant="outline" 
        size="sm" 
        onClick={() => setIsCollapsed(false)}
        className="fixed bottom-4 right-4 z-50 bg-yellow-500 text-black hover:bg-yellow-400"
      >
        Show Debug ({logs.length})
      </Button>
    );
  }

  return (
    <Card className="fixed bottom-4 right-4 w-[500px] max-h-[400px] z-50 border-yellow-500 bg-black/95 text-white overflow-hidden">
      <CardHeader className="py-2 px-4 flex flex-row items-center justify-between bg-yellow-500 text-black">
        <CardTitle className="text-sm font-mono">🐛 Debug Panel</CardTitle>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={onClear} className="h-6 px-2 text-black hover:bg-yellow-400">
            Clear
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setIsCollapsed(true)} className="h-6 px-2 text-black hover:bg-yellow-400">
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-0 overflow-auto max-h-[340px]">
        {logs.length === 0 ? (
          <p className="p-4 text-gray-400 text-sm font-mono">No logs yet. Make a search to see debug info.</p>
        ) : (
          <div className="divide-y divide-gray-700">
            {logs.map((log, index) => (
              <div key={index} className="p-3 text-xs font-mono">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`px-1.5 py-0.5 rounded text-[10px] uppercase font-bold ${
                    log.type === 'request' ? 'bg-blue-600' :
                    log.type === 'response' ? 'bg-green-600' :
                    log.type === 'error' ? 'bg-red-600' :
                    'bg-gray-600'
                  }`}>
                    {log.type}
                  </span>
                  <span className="text-gray-400">
                    {log.timestamp.toLocaleTimeString()}
                  </span>
                </div>
                <p className="text-gray-300 mb-1">{log.message}</p>
                {log.data !== undefined && (
                  <pre className="bg-gray-900 p-2 rounded overflow-x-auto text-green-400 whitespace-pre-wrap break-all">
                    {typeof log.data === 'string' ? log.data : JSON.stringify(log.data, null, 2)}
                  </pre>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
