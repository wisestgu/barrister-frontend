import { LANGUAGES, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface Props {
  value: Lang;
  onChange: (lang: Lang) => void;
  variant?: "default" | "compact";
}

export const LanguageSwitcher = ({ value, onChange, variant = "default" }: Props) => {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full bg-secondary/70 backdrop-blur-sm border border-border p-1",
        variant === "compact" && "scale-90",
      )}
      role="tablist"
      aria-label="Choose language"
    >
      {LANGUAGES.map((lang) => {
        const active = value === lang.id;
        return (
          <button
            key={lang.id}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(lang.id)}
            className={cn(
              "relative px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-full transition-all duration-300 flex items-center gap-1.5",
              active
                ? "bg-primary text-primary-foreground shadow-soft"
                : "text-muted-foreground hover:text-primary",
            )}
          >
            <span className="text-base leading-none">{lang.flag}</span>
            <span>{lang.nativeName}</span>
          </button>
        );
      })}
    </div>
  );
};
