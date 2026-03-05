import { Users, Linkedin, Copy, Check, Star, MessageSquare, ArrowUpRight } from 'lucide-react';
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

  const getPriorityLabel = (priority: number) => {
    if (priority === 1) return { label: 'Top Priority', className: 'bg-destructive/10 text-destructive border-destructive/20' };
    if (priority === 2) return { label: 'High Priority', className: 'bg-warning/10 text-warning border-warning/20' };
    return { label: 'Secondary', className: 'bg-muted text-muted-foreground border-border' };
  };

  const isPrimaryTarget = (person: DecisionMaker) => {
    if (person.priority === 1) return true;
    return person.relevance.toUpperCase().includes('PRIMARY TARGET');
  };

  // Sort by priority (lowest number first), people without priority go last
  const sorted = [...decisionMakers].sort((a, b) => {
    const pa = a.priority ?? 99;
    const pb = b.priority ?? 99;
    return pa - pb;
  });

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
          {sorted.map((person, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg border ${isPrimaryTarget(person) ? 'border-primary/30 bg-primary/5' : 'border-border bg-secondary/30'}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="font-semibold text-foreground">{person.name}</h4>
                    {person.priority != null && (
                      <Badge className={`${getPriorityLabel(person.priority).className} gap-1 text-xs`}>
                        <Star className="h-3 w-3" />
                        {getPriorityLabel(person.priority).label}
                      </Badge>
                    )}
                    {!person.priority && isPrimaryTarget(person) && (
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

                  {person.outreach_angle && (
                    <div className="mt-3 p-2.5 rounded-md bg-primary/5 border border-primary/15">
                      <div className="flex items-center gap-1.5 text-xs font-medium text-primary mb-1">
                        <ArrowUpRight className="h-3 w-3" />
                        Outreach Angle
                      </div>
                      <p className="text-sm text-foreground leading-relaxed">{person.outreach_angle}</p>
                    </div>
                  )}

                  {person.accessibility_mentions && person.accessibility_mentions.length > 0 && (
                    <div className="mt-3">
                      <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground mb-1.5">
                        <MessageSquare className="h-3 w-3" />
                        Public Accessibility Mentions
                      </div>
                      <div className="space-y-1">
                        {person.accessibility_mentions.map((mention, i) => (
                          <p key={i} className="text-xs text-muted-foreground italic bg-secondary/50 px-2.5 py-1.5 rounded">
                            "{mention}"
                          </p>
                        ))}
                      </div>
                    </div>
                  )}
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
