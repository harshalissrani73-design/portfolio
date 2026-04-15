export type CaseStudyMetric = {
  label: string;
  value: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  challenge: string;
  strategy: string[];
  execution: string[];
  tools: string[];
  outcomes: CaseStudyMetric[];
  quote: string;
};

export type Stat = {
  label: string;
  value: string;
  detail: string;
};

export type SkillItem = {
  name: string;
  level: string;
};

export type SkillGroup = {
  title: string;
  description: string;
  items: SkillItem[];
};

export type SimpleCardItem = {
  title: string;
  body: string;
};

export type LeadPayload = {
  name: string;
  email: string;
  message: string;
  source: string;
};

export type LeadResponse = {
  success: boolean;
  id?: string;
  error?: string;
  issues?: string[];
};

export type LeadRecord = LeadPayload & {
  _id: string;
  createdAt: string;
};

export type AnalyticsPageStat = {
  page: string;
  visits: number;
};

export type AnalyticsActivity = {
  page: string;
  visits: number;
  timestamp: string;
};

export type AnalyticsSummary = {
  totalVisits: number;
  totalLeads: number;
  perPage: AnalyticsPageStat[];
  recentActivity: AnalyticsActivity[];
};
