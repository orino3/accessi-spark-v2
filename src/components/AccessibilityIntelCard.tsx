import { Shield, AlertTriangle, CheckCircle, FileText, Globe } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AccessibilityIntel } from '@/types/salesIntelligence';

interface AccessibilityIntelCardProps {
  intel: AccessibilityIntel;
}

export function AccessibilityIntelCard({ intel }: AccessibilityIntelCardProps) {
  const hasLawsuitRisk = intel.lawsuit_history.toLowerCase().includes('lawsuit') || 
                         intel.lawsuit_history.toLowerCase().includes('sued') ||
                         intel.lawsuit_history.toLowerCase().includes('legal') ||
                         intel.lawsuit_history.toLowerCase().includes('settlement');

  return (
    <Card className="card-shadow hover:card-shadow-hover transition-shadow duration-200 animate-fade-in" style={{ animationDelay: '0.2s' }}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Shield className="h-5 w-5 text-primary" />
          Accessibility Intel
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-medium uppercase tracking-wide">
            <CheckCircle className="h-3.5 w-3.5" />
            Current Status
          </div>
          <p className="text-sm leading-relaxed">{intel.current_status}</p>
        </div>

        <div className="space-y-1.5">
          <div className={`flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide ${hasLawsuitRisk ? 'text-destructive' : 'text-muted-foreground'}`}>
            <AlertTriangle className="h-3.5 w-3.5" />
            Lawsuit History
          </div>
          <p className={`text-sm leading-relaxed ${hasLawsuitRisk ? 'text-destructive font-medium bg-destructive/10 p-3 rounded-lg border border-destructive/20' : ''}`}>
            {intel.lawsuit_history}
          </p>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-medium uppercase tracking-wide">
            <Globe className="h-3.5 w-3.5" />
            Website Notes
          </div>
          <p className="text-sm leading-relaxed">{intel.website_notes}</p>
        </div>
      </CardContent>
    </Card>
  );
}
