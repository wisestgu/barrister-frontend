import { MessageCircle, BookOpen, Folder, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

export type DockSection = "chat" | "rights" | "cases" | "lawyers";

interface Props {
  active: DockSection;
  onSelect: (s: DockSection) => void;
}

const ITEMS: { id: DockSection; label: string; icon: typeof MessageCircle }[] = [
  { id: "chat", label: "Chat", icon: MessageCircle },
  { id: "rights", label: "Rights", icon: BookOpen },
  { id: "cases", label: "Cases", icon: Folder },
  { id: "lawyers", label: "Lawyers", icon: Heart },
];

export const FeatureDock = ({ active, onSelect }: Props) => {
  return (
    <div className="inline-flex items-center gap-1 p-1 rounded-full bg-card border border-border shadow-soft">
      {ITEMS.map((it) => {
        const isActive = active === it.id;
        const Icon = it.icon;
        return (
          <button
            key={it.id}
            onClick={() => onSelect(it.id)}
            className={cn(
              "px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all",
              isActive
                ? "bg-primary text-primary-foreground shadow-soft"
                : "text-muted-foreground hover:text-primary",
            )}
          >
            <Icon className="size-4" />
            <span className="hidden sm:inline">{it.label}</span>
          </button>
        );
      })}
    </div>
  );
};
