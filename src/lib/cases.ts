// localStorage-backed case tracker. Backend dev: swap with /api/cases endpoints.

export type CaseStatus = "reported" | "advised" | "letter_sent" | "at_station" | "in_court" | "resolved";

export const CASE_STATUSES: { id: CaseStatus; label: string; color: string }[] = [
  { id: "reported", label: "Reported", color: "bg-muted" },
  { id: "advised", label: "Advised", color: "bg-secondary" },
  { id: "letter_sent", label: "Letter Sent", color: "bg-accent/40" },
  { id: "at_station", label: "At Station", color: "bg-accent/70" },
  { id: "in_court", label: "In Court", color: "bg-primary/20" },
  { id: "resolved", label: "Resolved", color: "bg-green-500/30" },
];

export type CaseRecord = {
  id: string;
  title: string;
  topic: "police" | "landlord" | "employer" | "scam" | "general";
  description: string;
  status: CaseStatus;
  createdAt: number;
  updatedAt: number;
  events: { at: number; status: CaseStatus; note?: string }[];
};

const KEY = "barrister_claude_cases_v1";

export function loadCases(): CaseRecord[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    return JSON.parse(raw) as CaseRecord[];
  } catch {
    return [];
  }
}

export function saveCases(cases: CaseRecord[]) {
  localStorage.setItem(KEY, JSON.stringify(cases));
}

export function createCase(input: Omit<CaseRecord, "id" | "createdAt" | "updatedAt" | "status" | "events"> & { status?: CaseStatus }): CaseRecord {
  const now = Date.now();
  const status = input.status ?? "reported";
  const c: CaseRecord = {
    ...input,
    id: crypto.randomUUID(),
    status,
    createdAt: now,
    updatedAt: now,
    events: [{ at: now, status }],
  };
  const all = loadCases();
  saveCases([c, ...all]);
  return c;
}

export function updateCaseStatus(id: string, status: CaseStatus, note?: string) {
  const all = loadCases();
  const next = all.map((c) =>
    c.id === id
      ? { ...c, status, updatedAt: Date.now(), events: [...c.events, { at: Date.now(), status, note }] }
      : c,
  );
  saveCases(next);
  return next.find((c) => c.id === id);
}

export function deleteCase(id: string) {
  saveCases(loadCases().filter((c) => c.id !== id));
}
