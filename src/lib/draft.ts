import { DRAFT_KEY, EMPTY_DRAFT, type LeadDraft } from "./lead-schema";

// sessionStorage can throw (private mode, blocked storage), so every access is guarded.
export function readDraft(): LeadDraft {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY);
    return raw ? { ...EMPTY_DRAFT, ...JSON.parse(raw) } : { ...EMPTY_DRAFT };
  } catch {
    return { ...EMPTY_DRAFT };
  }
}

export function writeDraft(draft: Partial<LeadDraft>) {
  try {
    const { consent: _consent, ...rest } = { ...readDraft(), ...draft };
    void _consent;
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(rest));
  } catch {
    /* storage unavailable: the form still works, it just won't persist */
  }
}

export function clearDraft() {
  try {
    sessionStorage.removeItem(DRAFT_KEY);
  } catch {}
}
