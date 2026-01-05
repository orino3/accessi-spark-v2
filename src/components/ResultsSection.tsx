import { Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CompanyOverviewCard } from './CompanyOverviewCard';
import { DecisionMakersCard } from './DecisionMakersCard';
import { AccessibilityIntelCard } from './AccessibilityIntelCard';
import { OutreachStrategyCard } from './OutreachStrategyCard';
import { SalesIntelligenceResponse } from '@/types/salesIntelligence';
import { useState } from 'react';
import { toast } from 'sonner';

interface ResultsSectionProps {
  data: SalesIntelligenceResponse;
}

export function ResultsSection({ data }: ResultsSectionProps) {
  const [copied, setCopied] = useState(false);

  const copyAllResults = async () => {
    const text = `
SALES INTELLIGENCE: ${data.company.name}
=====================================

COMPANY OVERVIEW
Domain: ${data.company.domain}
Industry: ${data.company.industry}
Size: ${data.company.size}
Description: ${data.company.description}

DECISION MAKERS
${data.decision_makers.map(dm => `
• ${dm.name} - ${dm.title}
  LinkedIn: ${dm.linkedin_url}
  Relevance: ${dm.relevance}
`).join('')}

ACCESSIBILITY INTEL
Current Status: ${data.accessibility_intel.current_status}
Lawsuit History: ${data.accessibility_intel.lawsuit_history}
Website Notes: ${data.accessibility_intel.website_notes}

OUTREACH STRATEGY
Urgency: ${data.outreach_strategy.urgency_level}
Recommended Contact: ${data.outreach_strategy.recommended_contact}
Pitch Angle: ${data.outreach_strategy.pitch_angle}
    `.trim();

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success('All results copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Failed to copy results');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">
          Research Results
        </h2>
        <Button variant="outline" onClick={copyAllResults} className="gap-2">
          {copied ? (
            <>
              <Check className="h-4 w-4 text-success" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              Copy All Results
            </>
          )}
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <CompanyOverviewCard company={data.company} />
        <OutreachStrategyCard strategy={data.outreach_strategy} />
      </div>

      <DecisionMakersCard decisionMakers={data.decision_makers} />
      <AccessibilityIntelCard intel={data.accessibility_intel} />
    </div>
  );
}
