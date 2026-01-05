import { Search } from 'lucide-react';

export function EmptyState() {
  return (
    <div className="text-center py-16">
      <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
        <Search className="h-8 w-8 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-medium text-foreground mb-2">
        Start your research
      </h3>
      <p className="text-muted-foreground max-w-sm mx-auto">
        Enter a company name above to get AI-powered sales intelligence, decision makers, and accessibility insights.
      </p>
    </div>
  );
}
