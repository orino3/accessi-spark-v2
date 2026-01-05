import { Users, Linkedin, Copy, Check, Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DecisionMaker } from '@/types/salesIntelligence';
import { useState } from 'react';
import { toast } from 'sonner';

interface DecisionMakersCardProps {
  decisionMakers: DecisionMaker[];
}

export function DecisionMakersCard({ decisionMakers }: DecisionMakersCardProps) {
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const copyToClipboard = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(url);
      toast.success('LinkedIn URL copied to clipboard');
      setTimeout(() => setCopiedUrl(null), 2000);
    } catch {
      toast.error('Failed to copy URL');
    }
  };

  const isPrimaryTarget = (relevance: string) => {
    return relevance.toUpperCase().includes('PRIMARY TARGET');
  };

  return (
    <Card className="card-shadow hover:card-shadow-hover transition-shadow duration-200 animate-fade-in" style={{ animationDelay: '0.1s' }}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Users className="h-5 w-5 text-primary" />
          Decision Makers
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {decisionMakers.map((person, index) => (
            <div 
              key={index} 
              className={`p-4 rounded-lg border ${isPrimaryTarget(person.relevance) ? 'border-primary/30 bg-primary/5' : 'border-border bg-secondary/30'}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="font-semibold text-foreground">{person.name}</h4>
                    {isPrimaryTarget(person.relevance) && (
                      <Badge className="bg-primary/10 text-primary border-primary/20 gap-1">
                        <Star className="h-3 w-3" />
                        Primary Target
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-0.5">{person.title}</p>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                    {person.relevance.replace(/PRIMARY TARGET/gi, '').trim()}
                  </p>
                </div>
                <div className="flex gap-1.5 shrink-0">
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 px-2"
                    onClick={() => copyToClipboard(person.linkedin_url)}
                  >
                    {copiedUrl === person.linkedin_url ? (
                      <Check className="h-4 w-4 text-success" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 gap-1.5"
                    onClick={() => window.open(person.linkedin_url, '_blank')}
                  >
                    <Linkedin className="h-4 w-4" />
                    <span className="hidden sm:inline">LinkedIn</span>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
