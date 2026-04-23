import { useMemo, useState } from "react";
import { Search, Phone, Star, Heart, MapPin } from "lucide-react";
import { LAWYERS, SPECIALTIES, STATES } from "@/lib/lawyers";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const LawyerDirectory = () => {
  const [q, setQ] = useState("");
  const [state, setState] = useState<string>("All");
  const [spec, setSpec] = useState<string>("All");
  const [proBono, setProBono] = useState(false);

  const filtered = useMemo(() => {
    return LAWYERS.filter((l) => {
      if (state !== "All" && l.state !== state) return false;
      if (spec !== "All" && !l.specialty.includes(spec as never)) return false;
      if (proBono && !l.proBono) return false;
      if (q && !`${l.name} ${l.firm}`.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [q, state, spec, proBono]);

  const requestProBono = (name: string) => {
    try {
      const key = "barrister_probono_requests";
      const existing = JSON.parse(localStorage.getItem(key) || "[]");
      existing.unshift({ lawyer: name, requestedAt: Date.now(), status: "pending" });
      localStorage.setItem(key, JSON.stringify(existing.slice(0, 50)));
    } catch { /* ignore */ }
    toast.success(`Pro-bono request sent to ${name.split(",")[0]}.`, {
      description: "Saved locally. They typically respond within 48 hours.",
    });
  };

  return (
    <div className="bg-card rounded-3xl border border-border shadow-soft p-5 sm:p-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="size-9 rounded-xl bg-gradient-primary text-primary-foreground flex items-center justify-center">
          <Heart className="size-4" />
        </div>
        <div>
          <div className="font-extrabold text-primary">Find a Lawyer</div>
          <div className="text-xs text-muted-foreground">NBA-listed counsel · pro-bono available</div>
        </div>
      </div>

      <div className="mb-4 p-3 rounded-xl bg-accent/15 border border-accent/40">
        <p className="text-xs text-foreground font-medium">
          ⚠️ Sample profiles for demonstration. Real NBA-verified directory launching post-hackathon.
        </p>
      </div>

      <div className="space-y-2 mb-4">
        <div className="relative">
          <Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name or firm…"
            className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          <select
            value={state}
            onChange={(e) => setState(e.target.value)}
            className="text-xs font-semibold px-3 py-2 rounded-full bg-secondary border border-border focus:outline-none"
          >
            {STATES.map((s) => (
              <option key={s} value={s}>
                {s === "All" ? "All states" : s}
              </option>
            ))}
          </select>
          <select
            value={spec}
            onChange={(e) => setSpec(e.target.value)}
            className="text-xs font-semibold px-3 py-2 rounded-full bg-secondary border border-border focus:outline-none"
          >
            {SPECIALTIES.map((s) => (
              <option key={s} value={s}>
                {s === "All" ? "All specialties" : s}
              </option>
            ))}
          </select>
          <button
            onClick={() => setProBono((v) => !v)}
            className={cn(
              "text-xs font-semibold px-3 py-2 rounded-full border transition-all",
              proBono
                ? "bg-accent text-accent-foreground border-accent"
                : "bg-secondary border-border hover:border-primary",
            )}
          >
            ❤️ Pro-bono only
          </button>
        </div>
      </div>

      <div className="space-y-2 max-h-[480px] overflow-y-auto pr-1">
        {filtered.length === 0 && (
          <div className="text-center py-8 text-muted-foreground text-sm">No lawyers match your filters.</div>
        )}
        {filtered.map((l) => (
          <div
            key={l.id}
            className="border border-border rounded-2xl p-4 hover:border-primary hover:shadow-soft transition-all bg-background"
          >
            <div className="flex items-start gap-3">
              <div className="size-12 rounded-full bg-gradient-primary text-primary-foreground flex items-center justify-center font-bold shrink-0">
                {l.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-bold text-sm truncate">{l.name}</div>
                    <div className="text-xs text-muted-foreground truncate">{l.firm}</div>
                  </div>
                  <div className="flex items-center gap-0.5 text-xs font-bold text-accent-foreground bg-accent/30 px-2 py-0.5 rounded-full">
                    <Star className="size-3 fill-current" /> {l.rating}
                  </div>
                </div>
                <div className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                  <MapPin className="size-3" /> {l.state} · {l.yearsExperience} yrs
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {l.specialty.map((s) => (
                    <span key={s} className="text-[10px] font-bold bg-secondary text-secondary-foreground px-2 py-0.5 rounded-full">
                      {s}
                    </span>
                  ))}
                  {l.proBono && (
                    <span className="text-[10px] font-bold bg-accent/40 text-accent-foreground px-2 py-0.5 rounded-full">
                      ❤️ Pro-bono
                    </span>
                  )}
                </div>
                <div className="flex gap-2 mt-3">
                  <a
                    href={`tel:${l.phone}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-bold bg-primary text-primary-foreground rounded-xl py-2 hover:bg-primary/90"
                  >
                    <Phone className="size-3.5" /> Call
                  </a>
                  {l.proBono && (
                    <button
                      onClick={() => requestProBono(l.name)}
                      className="flex-1 text-xs font-bold bg-gradient-accent text-accent-foreground rounded-xl py-2 hover:opacity-90"
                    >
                      Request pro-bono
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
