import { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface SearchInputProps {
  onSearch: (companyName: string) => void;
  isLoading: boolean;
}

export function SearchInput({ onSearch, isLoading }: SearchInputProps) {
  const [companyName, setCompanyName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (companyName.trim() && !isLoading) {
      onSearch(companyName.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Enter company name (e.g., Wise, Shopify, Nike)"
            className="pl-12 h-14 text-base bg-card border-border focus:border-primary focus:ring-primary"
            disabled={isLoading}
          />
        </div>
        <Button 
          type="submit" 
          disabled={!companyName.trim() || isLoading}
          className="h-14 px-8 text-base font-medium"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Researching...
            </>
          ) : (
            'Research'
          )}
        </Button>
      </div>
      {isLoading && (
        <p className="text-center text-muted-foreground mt-4 text-sm animate-pulse-slow">
          AI is researching {companyName}... This may take 15-30 seconds.
        </p>
      )}
    </form>
  );
}
