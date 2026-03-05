import { Target, User, Zap, Package, AlertCircle, ShieldAlert, UserCheck } from 'lucide-react';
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

  const getProductBadgeStyles = (product: string) => {
    const p = product.toLowerCase();
    if (p.includes('widget')) return 'bg-blue-100 text-blue-800 border-blue-200';
    if (p.includes('services')) return 'bg-purple-100 text-purple-800 border-purple-200';
    if (p.includes('flow')) return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    return 'bg-secondary text-secondary-foreground border-border';
  };

  return (
    <Card className="card-shadow hover:card-shadow-hover transition-shadow duration-200 animate-fade-in" style={{ animationDelay: '0.3s' }}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Target className="h-5 w-5 text-primary" />
            Outreach Strategy
          </CardTitle>
          <div className="flex items-center gap-2">
            {strategy.recommended_product && (
              <Badge className={`${getProductBadgeStyles(strategy.recommended_product)} font-medium gap-1`}>
                <Package className="h-3 w-3" />
                {strategy.recommended_product}
              </Badge>
            )}
            <Badge className={`${getUrgencyStyles(strategy.urgency_level)} font-medium`}>
              <Zap className="h-3 w-3 mr-1" />
              {strategy.urgency_level} Urgency
            </Badge>
          </div>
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

        {strategy.urgency_reasoning && (
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-medium uppercase tracking-wide">
              <AlertCircle className="h-3.5 w-3.5" />
              Urgency Reasoning
            </div>
            <p className="text-sm leading-relaxed bg-secondary/50 p-3 rounded-lg border border-border">
              {strategy.urgency_reasoning}
            </p>
          </div>
        )}

        {strategy.per_person_strategy && strategy.per_person_strategy.length > 0 && (
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-medium uppercase tracking-wide">
              <UserCheck className="h-3.5 w-3.5" />
              Per-Person Approach
            </div>
            <div className="space-y-2">
              {strategy.per_person_strategy.map((ps, index) => (
                <div key={index} className="p-3 rounded-lg border border-border bg-secondary/30">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-semibold text-foreground">{ps.name}</span>
                    <span className="text-xs text-muted-foreground">{ps.role}</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{ps.approach}</p>
                  <p className="text-sm text-primary mt-1.5 italic">"{ps.opening_line}"</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {strategy.objection_prep && (
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-medium uppercase tracking-wide">
              <ShieldAlert className="h-3.5 w-3.5" />
              Objection Prep
            </div>
            <p className="text-sm leading-relaxed bg-secondary/50 p-3 rounded-lg border border-border whitespace-pre-line">
              {strategy.objection_prep}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
