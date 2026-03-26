const BASE_URL =
  "https://69c4623ab780a9ba03e988c5.mockapi.io/relay/api/v1";

export interface Org {
  id: string;
  name: string;
}

export interface Session {
  id: string;
  orgId: string;
  userId: string;
  scenario: string;
  score: number;
  createdAt: string;
}

export async function fetchOrgs(): Promise<Org[]> {
  const res = await fetch(`${BASE_URL}/orgs`);
  if (!res.ok) throw new Error(`Failed to fetch orgs: ${res.status}`);
  return res.json();
}

export async function fetchSessions(orgId: string): Promise<Session[]> {
  const res = await fetch(`${BASE_URL}/sessions?orgId=${orgId}`);
  if (!res.ok) throw new Error(`Failed to fetch sessions: ${res.status}`);
  return res.json();
}
