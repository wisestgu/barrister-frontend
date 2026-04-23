import { useState, useRef, useEffect } from "react";
import { X, Download, Copy, Share2, MessageCircle, Edit2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { generatePetitionFromBackend } from "@/lib/advisor";
import type { Lang } from "@/lib/i18n";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  petitionType: string;
  lang: Lang;
  caseDescription: string;
}

const RECIPIENT_DEFAULTS: Record<string, { name: string; title: string; office: string }> = {
  police: { name: "Divisional Police Officer", title: "DPO", office: "Lagos State Police Command" },
  landlord: { name: "Property Manager", title: "Sir/Madam", office: "Lagos State" },
  employer: { name: "Head of Human Resources", title: "HR Manager", office: "[Company Name]" },
  general: { name: "The Relevant Authority", title: "Sir/Madam", office: "Nigeria" },
};

export function PetitionModal({ isOpen, onClose, petitionType, lang, caseDescription }: Props) {
  const defaults = RECIPIENT_DEFAULTS[petitionType] || RECIPIENT_DEFAULTS.general;
  const [recipientName, setRecipientName] = useState(defaults.name);
  const [recipientTitle, setRecipientTitle] = useState(defaults.title);
  const [recipientOffice, setRecipientOffice] = useState(defaults.office);
  const [yourName, setYourName] = useState("");
  const [letterContent, setLetterContent] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);
  const letterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setLetterContent("");
      setIsGenerated(false);
    }
  }, [isOpen, petitionType]);

  const today = new Date().toLocaleDateString("en-NG", { day: "numeric", month: "long", year: "numeric" });

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const content = await generatePetitionFromBackend(
        caseDescription, petitionType, lang, recipientName, recipientTitle, recipientOffice,
      );
      const personalized = yourName ? content.replace(/\[Your Full Name\]/g, yourName) : content;
      setLetterContent(personalized);
      setIsGenerated(true);
    } catch {
      toast.error("Could not generate letter.");
    } finally {
      setIsGenerating(false);
    }
  };

  const plainText = letterContent;

  const handleCopy = async () => {
    if (!plainText) return toast.error("Generate the letter first.");
    await navigator.clipboard.writeText(plainText);
    toast.success("Copied to clipboard!");
  };

  const handleWhatsApp = () => {
    if (!plainText) return toast.error("Generate the letter first.");
    window.open(`https://wa.me/?text=${encodeURIComponent(plainText)}`, "_blank");
  };

  const handleTelegram = () => {
    if (!plainText) return toast.error("Generate the letter first.");
    window.open(`https://t.me/share/url?url=https://quick-responsify.lovable.app&text=${encodeURIComponent(plainText)}`, "_blank");
  };

  const handleDownload = () => {
    if (!plainText) return toast.error("Generate the letter first.");
    const blob = new Blob([plainText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `barrister-claude-${petitionType}-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    navigator.vibrate?.(15);
    toast.success("Letter downloaded!");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-foreground/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in" onClick={onClose}>
      <div className="bg-card w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl shadow-elevated max-h-[92vh] flex flex-col animate-scale-in" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-border flex-shrink-0 bg-gradient-primary text-primary-foreground rounded-t-3xl">
          <h2 className="font-extrabold text-lg">Legal Letter Generator</h2>
          <button onClick={onClose} className="p-2 hover:bg-primary-foreground/10 rounded-xl"><X className="size-5" /></button>
        </div>

        <div className="overflow-y-auto flex-1 p-5 space-y-4">
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Recipient</p>
            {[
              { label: "Title (e.g. DPO)", value: recipientTitle, setter: setRecipientTitle },
              { label: "Name / Office", value: recipientName, setter: setRecipientName },
              { label: "Organization", value: recipientOffice, setter: setRecipientOffice },
              { label: "Your Full Name", value: yourName, setter: setYourName, placeholder: "Enter your name" },
            ].map(({ label, value, setter, placeholder }) => (
              <div key={label}>
                <label className="text-xs text-muted-foreground block mb-1">{label}</label>
                <input
                  value={value}
                  onChange={(e) => setter(e.target.value)}
                  placeholder={placeholder || label}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
            ))}
          </div>

          {!isGenerated ? (
            <button onClick={handleGenerate} disabled={isGenerating}
              className="w-full py-3 bg-gradient-accent text-accent-foreground font-bold rounded-2xl hover:opacity-90 disabled:opacity-60 transition-opacity flex items-center justify-center gap-2">
              {isGenerating ? (<><Loader2 className="size-4 animate-spin" /> Generating with AI…</>) : (<><Edit2 className="size-4" /> Generate Letter</>)}
            </button>
          ) : (
            <>
              <div ref={letterRef} className="bg-background text-foreground p-5 rounded-2xl border border-border text-sm leading-relaxed font-serif-display whitespace-pre-wrap max-h-64 overflow-y-auto">
                {letterContent}
              </div>
              <button onClick={() => setIsGenerated(false)} className="text-xs text-muted-foreground underline">Edit fields & regenerate</button>
            </>
          )}

          <div className="grid grid-cols-2 gap-3">
            <button onClick={handleDownload} className="flex items-center justify-center gap-2 py-3 rounded-2xl bg-primary text-primary-foreground font-bold hover:opacity-90 transition-opacity">
              <Download className="size-4" /> Download
            </button>
            <button onClick={handleCopy} className="flex items-center justify-center gap-2 py-3 rounded-2xl border border-border text-foreground font-bold hover:bg-muted transition-colors">
              <Copy className="size-4" /> Copy
            </button>
            <button onClick={handleWhatsApp} className="flex items-center justify-center gap-2 py-3 rounded-2xl bg-green-600 text-white font-bold hover:opacity-90 transition-opacity">
              <MessageCircle className="size-4" /> WhatsApp
            </button>
            <button onClick={handleTelegram} className="flex items-center justify-center gap-2 py-3 rounded-2xl bg-blue-500 text-white font-bold hover:opacity-90 transition-opacity">
              <Share2 className="size-4" /> Telegram
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
