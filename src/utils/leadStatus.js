/** Set once an enquiry is sent, so the popup stops for the rest of the visit. */
export const LEAD_SENT_KEY = 'mm_lead_submitted';

export function markLeadSent() {
  try { sessionStorage.setItem(LEAD_SENT_KEY, '1'); } catch { /* storage is optional */ }
}
