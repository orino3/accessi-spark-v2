import { Target, User, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { OutreachStrategy } from '@/types/salesIntelligence';

interface OutreachStrategyCardProps {
  strategy: OutreachStrategy;
}

export function OutreachStrategyCard({ strategy }: OutreachStrategyCardProps) {
  const getUrgencyStyles = (level: string) => {
    const normalizedLevel = level.toLowerCase();
    if (normalizedLevel === 'high') {
      return 'bg-destructive text-destructive-foreground';
    }
    if (normalizedLevel === 'medium') {
      return 'bg-warning text-warning-foreground';
    }
    return 'bg-success text-success-foreground';
  };

  return (
    <Card className="card-shadow hover:card-shadow-hover transition-shadow duration-200 animate-fade-in" style={{ animationDelay: '0.3s' }}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Target className="h-5 w-5 text-primary" />
            Outreach Strategy
          </CardTitle>
          <Badge className={`${getUrgencyStyles(strategy.urgency_level)} font-medium`}>
            <Zap className="h-3 w-3 mr-1" />
            {strategy.urgency_level} Urgency
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-medium uppercase tracking-wide">
            <User className="h-3.5 w-3.5" />
            Recommended Contact
          </div>
          <p className="text-sm font-medium text-foreground">{strategy.recommended_contact}</p>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-medium uppercase tracking-wide">
            <Target className="h-3.5 w-3.5" />
            Pitch Angle
          </div>
          <div className="bg-primary p-4 rounded-lg">
            <p className="text-base leading-relaxed font-medium" style={{ color: 'white' }}>
              {strategy.pitch_angle}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
