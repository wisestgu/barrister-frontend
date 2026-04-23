import { Copy } from "lucide-react";
import { toast } from "sonner";

interface Props {
  citation: { label: string; source: string } | null;
  onClose: () => void;
  onAsk: (text: string) => void;
}

export function CitationSheet({ citation, onClose, onAsk }: Props) {
  if (!citation) return null;
  return (
    <div className="fixed inset-0 z-50 bg-foreground/60 backdrop-blur-sm flex items-end animate-fade-in" onClick={onClose}>
      <div className="bg-card w-full rounded-t-3xl p-6 space-y-4 max-h-[60vh] overflow-y-auto animate-slide-up" onClick={(e) => e.stopPropagation()}>
        <div className="w-10 h-1 rounded-full bg-muted mx-auto mb-2" />
        <h3 className="text-xl font-extrabold text-primary">⚖️ {citation.label}</h3>
        <p className="text-sm text-muted-foreground">{citation.source}</p>
        <p className="text-sm text-foreground">
          This provision of Nigerian law protects your fundamental rights. Tap below for a full plain-language explanation.
        </p>
        <div className="flex gap-3">
          <button onClick={() => { onAsk(`Explain ${citation.label} in simple terms`); onClose(); }}
            className="flex-1 py-3 bg-primary text-primary-foreground font-bold rounded-2xl hover:opacity-90">
            Ask Barrister Claude
          </button>
          <button onClick={() => { navigator.clipboard.writeText(`${citation.label} — ${citation.source}`); toast.success("Copied!"); }}
            className="p-3 border border-border rounded-2xl hover:bg-muted">
            <Copy className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
