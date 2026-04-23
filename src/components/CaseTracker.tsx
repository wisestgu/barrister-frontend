import { useEffect, useState } from "react";
import { Folder, Plus, Trash2, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CASE_STATUSES,
  type CaseRecord,
  type CaseStatus,
  deleteCase,
  loadCases,
  updateCaseStatus,
} from "@/lib/cases";
import { cn } from "@/lib/utils";

interface Props {
  onNewCase?: () => void;
}

export const CaseTracker = ({ onNewCase }: Props) => {
  const [cases, setCases] = useState<CaseRecord[]>([]);
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    setCases(loadCases());
    const onStorage = () => setCases(loadCases());
    window.addEventListener("storage", onStorage);
    window.addEventListener("cases:updated", onStorage);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("cases:updated", onStorage);
    };
  }, []);

  const refresh = () => {
    setCases(loadCases());
    window.dispatchEvent(new Event("cases:updated"));
  };

  const advance = (id: string, status: CaseStatus) => {
    updateCaseStatus(id, status);
    refresh();
  };

  const remove = (id: string) => {
    deleteCase(id);
    refresh();
  };

  return (
    <div className="bg-card rounded-3xl border border-border shadow-soft p-5 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="size-9 rounded-xl bg-gradient-primary text-primary-foreground flex items-center justify-center">
            <Folder className="size-4" />
          </div>
          <div>
            <div className="font-extrabold text-primary">My Cases</div>
            <div className="text-xs text-muted-foreground">
              {cases.length} {cases.length === 1 ? "case" : "cases"} tracked locally
            </div>
          </div>
        </div>
        {onNewCase && (
          <Button onClick={onNewCase} size="sm" className="rounded-full font-semibold">
            <Plus className="size-4" /> New
          </Button>
        )}
      </div>

      {cases.length === 0 ? (
        <div className="text-center py-10 text-muted-foreground text-sm">
          No cases yet. Ask Barrister Claude about a wahala and save it as a case.
        </div>
      ) : (
        <div className="space-y-2">
          {cases.map((c) => {
            const meta = CASE_STATUSES.find((s) => s.id === c.status)!;
            const isOpen = openId === c.id;
            return (
              <div key={c.id} className="border border-border rounded-2xl overflow-hidden bg-background">
                <button
                  onClick={() => setOpenId(isOpen ? null : c.id)}
                  className="w-full flex items-center gap-3 p-3 text-left hover:bg-secondary/50 transition-colors"
                >
                  <div className={cn("size-10 rounded-xl flex items-center justify-center text-lg shrink-0", meta.color)}>
                    {topicEmoji(c.topic)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-sm truncate">{c.title}</div>
                    <div className="text-xs text-muted-foreground">
                      {meta.label} · {new Date(c.updatedAt).toLocaleDateString()}
                    </div>
                  </div>
                  <ChevronDown className={cn("size-4 text-muted-foreground transition-transform", isOpen && "rotate-180")} />
                </button>

                {isOpen && (
                  <div className="px-3 pb-3 space-y-3 animate-fade-in">
                    <p className="text-sm text-muted-foreground bg-secondary/40 rounded-xl p-3">{c.description}</p>

                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
                        Update status
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {CASE_STATUSES.map((s) => (
                          <button
                            key={s.id}
                            onClick={() => advance(c.id, s.id)}
                            className={cn(
                              "text-xs font-semibold px-2.5 py-1 rounded-full border transition-all",
                              c.status === s.id
                                ? "bg-primary text-primary-foreground border-primary"
                                : "bg-card border-border hover:border-primary",
                            )}
                          >
                            {s.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
                        Timeline
                      </div>
                      <ol className="relative border-l-2 border-border pl-4 space-y-2">
                        {c.events.slice().reverse().map((e, i) => {
                          const m = CASE_STATUSES.find((s) => s.id === e.status)!;
                          return (
                            <li key={i} className="relative">
                              <span className="absolute -left-[22px] top-1 size-3 rounded-full bg-primary ring-2 ring-card" />
                              <div className="text-xs font-bold text-foreground">{m.label}</div>
                              <div className="text-[11px] text-muted-foreground">
                                {new Date(e.at).toLocaleString()}
                              </div>
                            </li>
                          );
                        })}
                      </ol>
                    </div>

                    <button
                      onClick={() => remove(c.id)}
                      className="text-xs text-destructive hover:underline font-semibold inline-flex items-center gap-1"
                    >
                      <Trash2 className="size-3" /> Delete case
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

function topicEmoji(t: CaseRecord["topic"]): string {
  switch (t) {
    case "police":
      return "🚓";
    case "landlord":
      return "🏠";
    case "employer":
      return "💼";
    case "scam":
      return "🛡️";
    default:
      return "⚖️";
  }
}
