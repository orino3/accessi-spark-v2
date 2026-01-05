import { Building2, Globe, Briefcase, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Company } from '@/types/salesIntelligence';

interface CompanyOverviewCardProps {
  company: Company;
}

export function CompanyOverviewCard({ company }: CompanyOverviewCardProps) {
  return (
    <Card className="card-shadow hover:card-shadow-hover transition-shadow duration-200 animate-fade-in">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Building2 className="h-5 w-5 text-primary" />
          {company.name}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-medium uppercase tracking-wide">
              <Globe className="h-3.5 w-3.5" />
              Domain
            </div>
            <p className="text-sm font-medium truncate">{company.domain}</p>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-medium uppercase tracking-wide">
              <Briefcase className="h-3.5 w-3.5" />
              Industry
            </div>
            <p className="text-sm font-medium">{company.industry}</p>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-medium uppercase tracking-wide">
              <Users className="h-3.5 w-3.5" />
              Size
            </div>
            <p className="text-sm font-medium">{company.size}</p>
          </div>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {company.description}
        </p>
      </CardContent>
    </Card>
  );
}
