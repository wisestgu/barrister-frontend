import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, BookOpen } from "lucide-react";
import { RIGHTS, type RightCard } from "@/lib/rights";
import { cn } from "@/lib/utils";

const CATS: { id: RightCard["category"] | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "police", label: "🚓 Police" },
  { id: "tenancy", label: "🏠 Tenancy" },
  { id: "work", label: "💼 Work" },
  { id: "consumer", label: "🛒 Consumer" },
  { id: "court", label: "⚖️ Court" },
];

export const RightsCards = () => {
  const [cat, setCat] = useState<RightCard["category"] | "all">("all");
  const [idx, setIdx] = useState(0);
  const filtered = cat === "all" ? RIGHTS : RIGHTS.filter((r) => r.category === cat);

  useEffect(() => setIdx(0), [cat]);

  const prev = () => setIdx((i) => (i - 1 + filtered.length) % filtered.length);
  const next = () => setIdx((i) => (i + 1) % filtered.length);

  if (filtered.length === 0) return null;
  const card = filtered[idx];

  return (
    <div className="bg-card rounded-3xl border border-border shadow-soft p-5 sm:p-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="size-9 rounded-xl bg-gradient-primary text-primary-foreground flex items-center justify-center">
          <BookOpen className="size-4" />
        </div>
        <div>
          <div className="font-extrabold text-primary">Know Your Rights</div>
          <div className="text-xs text-muted-foreground">Swipe through key Nigerian laws</div>
        </div>
      </div>

      <div className="flex gap-1.5 overflow-x-auto pb-3 -mx-1 px-1">
        {CATS.map((c) => (
          <button
            key={c.id}
            onClick={() => setCat(c.id)}
            className={cn(
              "shrink-0 text-xs font-semibold px-3 py-1.5 rounded-full border transition-all",
              cat === c.id
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-secondary text-secondary-foreground border-border hover:border-primary",
            )}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="relative">
        <div
          key={card.id}
          className="bg-gradient-to-br from-primary to-primary-glow text-primary-foreground rounded-2xl p-6 min-h-[220px] flex flex-col justify-between shadow-elevated animate-scale-in"
        >
          <div>
            <div className="text-5xl mb-3">{card.emoji}</div>
            <h3 className="text-xl font-extrabold mb-2 leading-tight">{card.title}</h3>
            <p className="text-sm opacity-90 leading-relaxed">{card.body}</p>
          </div>
          <div className="mt-4">
            <span className="inline-flex items-center gap-1 text-xs font-bold bg-accent text-accent-foreground px-2.5 py-1 rounded-full">
              📜 {card.cite}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4">
          <button
            onClick={prev}
            aria-label="Previous"
            className="size-10 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center"
          >
            <ChevronLeft className="size-5" />
          </button>
          <div className="flex gap-1.5">
            {filtered.map((_, i) => (
              <span
                key={i}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  i === idx ? "w-6 bg-primary" : "w-1.5 bg-muted",
                )}
              />
            ))}
          </div>
          <button
            onClick={next}
            aria-label="Next"
            className="size-10 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
