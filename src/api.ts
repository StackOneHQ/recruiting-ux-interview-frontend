import { showError } from './toast';

const BASE = import.meta.env.VITE_API_BASE || 'https://recruiting-ux-interview-api.stackonehq.workers.dev';

export const API_DOCS_URL = `${BASE}/docs`;

export type LogEntry = {
  id: string;
  timestamp: string;
  method: string;
  path: string;
  provider: string;
  category: string;
  statusCode: number;
  durationMs: number;
  region: string;
  accountId: string;
  requestId: string;
  ipAddress: string;
};

async function request(path: string): Promise<any> {
  try {
    const res = await fetch(`${BASE}${path}`, { cache: 'no-store' });
    if (!res.ok) {
      showError();
      return null;
    }
    return await res.json();
  } catch {
    showError();
    return null;
  }
}

export async function fetchAllLogs(): Promise<LogEntry[]> {
  const json = await request('/logs');
  return json ? json.data : [];
}

export async function fetchLogDetails(id: string): Promise<any> {
  return request(`/logs/${id}`);
}

export async function fetchFacets(): Promise<any> {
  return request('/facets');
}
