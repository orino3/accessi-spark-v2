import { SearchInput } from '@/components/SearchInput';
import { ResultsSection } from '@/components/ResultsSection';
import { EmptyState } from '@/components/EmptyState';
import { ErrorState } from '@/components/ErrorState';
import { useSalesIntelligence } from '@/hooks/useSalesIntelligence';
import { DebugPanel } from '@/components/DebugPanel';

const Index = () => {
  const { data, isLoading, error, search, lastSearch, debugLogs, clearDebugLogs } = useSalesIntelligence();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container max-w-5xl mx-auto px-4 py-6">
          <div className="text-center">
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
              AccessiBe Sales Intelligence
            </h1>
            <p className="text-muted-foreground mt-1">
              Research prospects for accessibility outreach
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container max-w-5xl mx-auto px-4 py-8">
        {/* Search Section */}
        <section className="mb-10">
          <SearchInput onSearch={search} isLoading={isLoading} />
        </section>

        {/* Results Section */}
        <section>
          {error && (
            <ErrorState 
              message={error} 
              onRetry={() => search(lastSearch)}
            />
          )}
          
          {!error && !isLoading && !data && <EmptyState />}
          
          {!error && data && <ResultsSection data={data} />}
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-auto">
        <div className="container max-w-5xl mx-auto px-4 py-4">
          <p className="text-center text-sm text-muted-foreground">
            Powered by AI • Built for AccessiBe Sales Team
          </p>
        </div>
      </footer>

      {/* DEBUG PANEL - Remove this component when done debugging */}
      <DebugPanel logs={debugLogs} onClear={clearDebugLogs} />
    </div>
  );
};

export default Index;
