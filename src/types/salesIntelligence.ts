export interface DecisionMaker {
  name: string;
  title: string;
  linkedin_url: string;
  relevance: string;
  accessibility_mentions?: string[];
  outreach_angle?: string;
  priority?: number;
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

export interface PerPersonStrategy {
  name: string;
  role: string;
  approach: string;
  opening_line: string;
}

export interface OutreachStrategy {
  pitch_angle: string;
  urgency_level: 'High' | 'Medium' | 'Low' | string;
  recommended_contact: string;
  recommended_product?: string;
  urgency_reasoning?: string;
  per_person_strategy?: PerPersonStrategy[];
  objection_prep?: string;
}

export interface SalesIntelligenceResponse {
  company: Company;
  decision_makers: DecisionMaker[];
  accessibility_intel: AccessibilityIntel;
  outreach_strategy: OutreachStrategy;
}
