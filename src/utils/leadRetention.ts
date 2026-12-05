import type { LeadRecord } from '../types/stepstone.ts';

export const LEAD_RETENTION_DAYS = 3;
export const LEAD_RETENTION_MS = LEAD_RETENTION_DAYS * 24 * 60 * 60 * 1000;

export function getLeadAgeStartMs(
  lead: Pick<LeadRecord, 'discovered_at' | 'inspection_date'>
): number | null {
  if (lead.discovered_at) {
    const parsed = Date.parse(lead.discovered_at);
    if (!Number.isNaN(parsed)) return parsed;
  }
  if (lead.inspection_date) {
    const parsed = Date.parse(`${lead.inspection_date}T00:00:00.000Z`);
    if (!Number.isNaN(parsed)) return parsed;
  }
  return null;
}

export function isLeadExpired(
  lead: Pick<LeadRecord, 'discovered_at' | 'inspection_date'>,
  nowMs: number = Date.now()
): boolean {
  const startMs = getLeadAgeStartMs(lead);
  if (startMs === null) return false;
  return nowMs - startMs >= LEAD_RETENTION_MS;
}

export function pruneExpiredLeads(
  leads: LeadRecord[],
  nowMs: number = Date.now()
): { activeLeads: LeadRecord[]; expiredCount: number } {
  const activeLeads: LeadRecord[] = [];
  let expiredCount = 0;

  for (const lead of leads) {
    if (isLeadExpired(lead, nowMs)) {
      expiredCount++;
    } else {
      activeLeads.push(lead);
    }
  }

  return { activeLeads, expiredCount };
}

export function formatLeadRetentionRemaining(
  lead: Pick<LeadRecord, 'discovered_at' | 'inspection_date'>,
  nowMs: number = Date.now()
): string {
  const startMs = getLeadAgeStartMs(lead);
  if (startMs === null) return `${LEAD_RETENTION_DAYS}d left`;

  const remainingMs = Math.max(0, startMs + LEAD_RETENTION_MS - nowMs);
  const totalHours = Math.floor(remainingMs / (60 * 60 * 1000));
  if (totalHours <= 0) return '<1h left';

  const days = Math.floor(totalHours / 24);
  const hours = totalHours % 24;
  if (days >= 1) {
    return hours > 0 ? `${days}d ${hours}h left` : `${days}d left`;
  }
  return `${totalHours}h left`;
}
