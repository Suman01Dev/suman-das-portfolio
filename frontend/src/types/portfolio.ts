export interface EngineeringPrinciple {
  index: string;
  title: string;
  eyebrow: string;
  description: string;
  stack: string[];
}

export interface Profile {
  id: number;
  full_name: string;
  studio_handle: string;
  tagline: string;
  bio: string;
  location: string;
  email: string;
  phone: string;
  linkedin_url: string;
  focus_pillars: string[];
  principles: EngineeringPrinciple[];
}

export interface FlowStep {
  step: string;
  node: string;
  role: string;
  note: string;
}

export interface TraceSpan {
  service: string;
  startMs: number;
  durationMs: number;
  color: 'amber' | 'cyan';
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  domain_tag: string;
  accent_color: string;
  summary: string;
  architecture_flow: FlowStep[];
  tech_stack: string[];
  interactive_demo: {
    latency?: string;
    pattern?: string;
    security?: string;
    traceSpans?: TraceSpan[];
  };
  stars: number;
}

export interface Skill {
  id: number;
  category: string;
  name: string;
  is_core: boolean;
  display_order: number;
}

export interface PortfolioData {
  profile: Profile;
  projects: Project[];
  skills: Skill[];
  skillGroups: Record<string, Skill[]>;
  stats: {
    totalInquiries: number;
  };
}

export interface HealthStatus {
  status: string;
  database: {
    connected: boolean;
    engine?: string;
    serverTime?: string;
  };
}
