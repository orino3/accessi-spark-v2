export interface DecisionMaker {
  name: string;
  title: string;
  linkedin_url: string;
  relevance: string;
}

export interface Company {
  name: string;
  domain: string;
  industry: string;
  size: string;
  description: string;
}

export interface AccessibilityIntel {
  current_status: string;
  lawsuit_history: string;
  website_notes: string;
}

export interface OutreachStrategy {
  pitch_angle: string;
  urgency_level: 'High' | 'Medium' | 'Low' | string;
  recommended_contact: string;
}

export interface SalesIntelligenceResponse {
  company: Company;
  decision_makers: DecisionMaker[];
  accessibility_intel: AccessibilityIntel;
  outreach_strategy: OutreachStrategy;
}
