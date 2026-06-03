const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8787';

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

export async function fetchAllLogs(): Promise<LogEntry[]> {
  const res = await fetch(`${BASE}/logs`);
  const json = await res.json();
  return json.data;
}

export async function fetchLogDetails(id: string): Promise<any> {
  const res = await fetch(`${BASE}/logs/${id}/details`);
  const json = await res.json();
  return json;
}

export async function fetchFacets(): Promise<any> {
  const res = await fetch(`${BASE}/facets`);
  return res.json();
}
