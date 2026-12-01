import type { HealthStatus, PortfolioData } from '../types/portfolio';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

export async function fetchHealth(): Promise<HealthStatus> {
  const res = await fetch(`${API_BASE}/health`);
  if (!res.ok) {
    throw new Error('Backend API unavailable');
  }
  return res.json();
}

export async function fetchPortfolio(): Promise<PortfolioData> {
  const res = await fetch(`${API_BASE}/portfolio`);
  if (!res.ok) {
    throw new Error('Failed to load portfolio data from PostgreSQL API');
  }
  return res.json();
}

export async function starProject(slug: string): Promise<{ slug: string; stars: number }> {
  const res = await fetch(`${API_BASE}/projects/${encodeURIComponent(slug)}/star`, {
    method: 'PATCH'
  });
  if (!res.ok) {
    throw new Error('Could not update project star count');
  }
  const data = await res.json();
  return data.project;
}

export interface ContactPayload {
  name: string;
  email: string;
  company: string;
  inquiryType: string;
  message: string;
}

export async function submitContact(payload: ContactPayload): Promise<{
  success: boolean;
  submission: { id: number; name: string; inquiry_type: string; created_at: string };
  totalInquiries: number;
}> {
  const res = await fetch(`${API_BASE}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Failed to submit inquiry');
  }
  return data;
}
