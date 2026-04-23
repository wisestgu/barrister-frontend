import { useEffect, useRef, useState, type FormEvent } from "react";
import { Send, Mic, MicOff, FileText, Scale, Loader2, Sparkles, Volume2, VolumeX, Bookmark, Share2, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { UI_COPY, type Lang } from "@/lib/i18n";
import { type ChatMessage, getAdvisorResponse } from "@/lib/advisor";
import { useVoice } from "@/hooks/useVoice";
import { createCase } from "@/lib/cases";
import { PetitionModal } from "./PetitionModal";
import { CitationSheet } from "./CitationSheet";

interface Props {
  lang: Lang;
}

export const ChatInterface = ({ lang }: Props) => {
  const t = UI_COPY[lang];
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = sessionStorage.getItem(`bc_chat_${lang}`);
      if (saved) return JSON.parse(saved) as ChatMessage[];
    } catch { /* ignore */ }
    return [];
  });
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [petitionFor, setPetitionFor] = useState<{ msgId: string } | null>(null);
  const [activeCitation, setActiveCitation] = useState<{ label: string; source: string } | null>(null);
  const [autoSpeak, setAutoSpeak] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const voice = useVoice(lang);

  const isDemo = !import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(`bc_chat_${lang}`);
      if (saved) {
        const parsed = JSON.parse(saved) as ChatMessage[];
        if (parsed.length > 0) { setMessages(parsed); setPetitionFor(null); return; }
      }
    } catch { /* ignore */ }
    setMessages([{ id: "greet", role: "assistant", content: t.greeting, timestamp: Date.now() }]);
    setPetitionFor(null);
  }, [lang, t.greeting]);

  useEffect(() => {
    if (messages.length > 1) {
      try { sessionStorage.setItem(`bc_chat_${lang}`, JSON.stringify(messages.slice(-30))); } catch { /* ignore */ }
    }
  }, [messages, lang]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isThinking]);

  useEffect(() => { if (voice.transcript) setInput(voice.transcript); }, [voice.transcript]);

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isThinking) return;

    const userMsg: ChatMessage = { id: crypto.randomUUID(), role: "user", content: trimmed, timestamp: Date.now() };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setIsThinking(true);

    const assistantId = crypto.randomUUID();
    setMessages((m) => [...m, { id: assistantId, role: "assistant", content: "", timestamp: Date.now() }]);

    try {
      const reply = await getAdvisorResponse(trimmed, lang, (partial) => {
        setMessages((m) => m.map((msg) => msg.id === assistantId ? { ...msg, content: partial } : msg));
      });
      setMessages((m) => m.map((msg) => msg.id === assistantId ? {
        ...msg, content: reply.content, citations: reply.citations,
        showPetition: reply.showPetition, petitionType: reply.petitionType,
      } : msg));
      if (autoSpeak && reply.content) voice.speak(reply.content);

      // Auto-save case
      if (reply.showPetition && reply.petitionType) {
        try {
          createCase({
            title: trimmed.slice(0, 60),
            topic: reply.petitionType === "general" ? "general" : reply.petitionType,
            description: trimmed,
          });
          window.dispatchEvent(new Event("cases:updated"));
        } catch { /* ignore */ }
      }
    } catch (err) {
      const msgText = err instanceof Error && err.message.includes("429")
        ? "Too many questions at once. Wait 30 seconds and try again."
        : "Network wahala. Try again shortly.";
      setMessages((m) => m.map((msg) => msg.id === assistantId ? { ...msg, content: msgText } : msg));
    } finally {
      setIsThinking(false);
    }
  };

  const onSubmit = (e: FormEvent) => { e.preventDefault(); send(input); };
  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); }
  };

  const onVoice = () => {
    if (!voice.supported) { toast.error("Voice not supported. Try Chrome on Android/Desktop."); return; }
    if (voice.listening) {
      voice.stop();
      setTimeout(() => { if (input.trim()) send(input); }, 250);
    } else { voice.start(); }
  };

  const toggleSpeak = (msg: ChatMessage) => {
    if (voice.speaking) voice.stopSpeaking(); else voice.speak(msg.content);
  };

  const saveAsCase = (msg: ChatMessage) => {
    const idx = messages.findIndex((m) => m.id === msg.id);
    const prevUser = [...messages.slice(0, idx)].reverse().find((m) => m.role === "user");
    if (!prevUser) { toast.error("Nothing to save yet."); return; }
    const topic = msg.petitionType === "general" || !msg.petitionType ? "general" : msg.petitionType;
    createCase({ title: prevUser.content.slice(0, 60), topic, description: prevUser.content });
    window.dispatchEvent(new Event("cases:updated"));
    toast.success("Case saved. View it in My Cases.");
  };

  const openPetition = (msgId: string) => setPetitionFor({ msgId });

  const petitionContext = (() => {
    if (!petitionFor) return null;
    const idx = messages.findIndex((m) => m.id === petitionFor.msgId);
    if (idx < 0) return null;
    const msg = messages[idx];
    const prevUser = [...messages.slice(0, idx)].reverse().find((m) => m.role === "user");
    return {
      type: msg.petitionType ?? "general",
      desc: prevUser?.content ?? "[Describe the incident]",
    };
  })();

  const quickPrompts = [t.prompt1, t.prompt2, t.prompt3, t.prompt4];

  return (
    <div className="w-full max-w-3xl mx-auto bg-card rounded-3xl shadow-elevated border border-border overflow-hidden flex flex-col h-[640px] max-h-[85vh] animate-scale-in">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-gradient-primary text-primary-foreground">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="size-11 rounded-full bg-accent flex items-center justify-center text-accent-foreground font-extrabold shadow-glow">
              <Scale className="size-5" />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full bg-green-400 ring-2 ring-primary" />
          </div>
          <div>
            <div className="font-bold leading-tight">Barrister Claude</div>
            <div className="text-xs opacity-80 flex items-center gap-1">
              <Sparkles className="size-3" /> {t.tagline}
            </div>
          </div>
        </div>
        <button
          onClick={() => { setAutoSpeak((v) => !v); if (autoSpeak) voice.stopSpeaking(); }}
          className={cn("text-xs font-bold px-3 py-1.5 rounded-full transition-all flex items-center gap-1.5",
            autoSpeak ? "bg-accent text-accent-foreground" : "bg-primary-foreground/10 hover:bg-primary-foreground/20")}
          title="Toggle auto speak"
        >
          {autoSpeak ? <Volume2 className="size-3.5" /> : <VolumeX className="size-3.5" />}
          <span className="hidden sm:inline">Auto-speak</span>
        </button>
      </div>

      {/* Demo badge */}
      {isDemo && (
        <div className="flex justify-center py-2 bg-accent/10 border-b border-border">
          <span className="text-[11px] px-3 py-1 rounded-full bg-accent/30 text-accent-foreground font-bold">
            🟡 Demo Mode — Connect backend for live AI
          </span>
        </div>
      )}

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 sm:px-5 py-5 space-y-4 bg-background/40">
        {messages.map((msg, i) => {
          const isLastEmpty = i === messages.length - 1 && msg.role === "assistant" && msg.content === "" && isThinking;
          return (
            <MessageBubble
              key={msg.id}
              msg={msg}
              streaming={isLastEmpty}
              isThinking={isLastEmpty}
              onPetition={openPetition}
              onSave={saveAsCase}
              onSpeak={toggleSpeak}
              onCitation={setActiveCitation}
              isSpeaking={voice.speaking}
              petitionLabel={t.petition}
              thinkingLabel={t.thinking}
            />
          );
        })}
      </div>

      {/* Quick prompts */}
      {messages.length <= 1 && !isThinking && (
        <div className="px-4 sm:px-5 py-3 border-t border-border bg-secondary/30">
          <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
            {quickPrompts.map((p) => (
              <button key={p} onClick={() => send(p)}
                className="shrink-0 text-xs sm:text-sm px-3 py-1.5 rounded-full bg-card border border-border hover:border-primary hover:text-primary hover:shadow-soft transition-all duration-200 font-medium">
                {p}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <form onSubmit={onSubmit} className="border-t border-border p-3 sm:p-4 bg-card flex items-end gap-2">
        <button type="button" onClick={onVoice} aria-label={t.voice}
          className={cn("size-11 shrink-0 rounded-2xl flex items-center justify-center transition-colors",
            voice.listening ? "bg-destructive text-destructive-foreground animate-pulse"
              : "bg-secondary text-primary hover:bg-primary hover:text-primary-foreground")}>
          {voice.listening ? <MicOff className="size-5" /> : <Mic className="size-5" />}
        </button>
        <textarea ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={onKeyDown}
          placeholder={voice.listening ? "Listening…" : t.inputPlaceholder} rows={1}
          className="flex-1 resize-none rounded-2xl border border-input bg-background px-4 py-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-primary/40 max-h-32" />
        <Button type="submit" disabled={!input.trim() || isThinking}
          className="h-11 shrink-0 rounded-2xl bg-gradient-accent text-accent-foreground hover:opacity-90 font-bold px-4 sm:px-5">
          {isThinking ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
          <span className="hidden sm:inline ml-1.5">{t.send}</span>
        </Button>
      </form>

      {/* Modals */}
      {petitionContext && (
        <PetitionModal
          isOpen={!!petitionFor}
          onClose={() => setPetitionFor(null)}
          petitionType={petitionContext.type}
          lang={lang}
          caseDescription={petitionContext.desc}
        />
      )}
      <CitationSheet citation={activeCitation} onClose={() => setActiveCitation(null)} onAsk={send} />
    </div>
  );
};

const MessageBubble = ({
  msg, streaming, isThinking, onPetition, onSave, onSpeak, onCitation, isSpeaking, petitionLabel, thinkingLabel,
}: {
  msg: ChatMessage;
  streaming: boolean;
  isThinking: boolean;
  onPetition: (id: string) => void;
  onSave: (m: ChatMessage) => void;
  onSpeak: (m: ChatMessage) => void;
  onCitation: (c: { label: string; source: string }) => void;
  isSpeaking: boolean;
  petitionLabel: string;
  thinkingLabel: string;
}) => {
  const isUser = msg.role === "user";
  const isGreeting = msg.id === "greet";

  const handleShare = () => {
    const text = msg.content;
    if (navigator.share) {
      navigator.share({ title: "Barrister Claude", text }).catch(() => {});
    } else {
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
    }
  };

  return (
    <div className={cn("group flex gap-2 animate-slide-up", isUser ? "justify-end" : "justify-start")}>
      {!isUser && (
        <div className="size-8 shrink-0 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground text-xs font-bold mt-0.5">
          BC
        </div>
      )}
      <div className={cn("max-w-[85%] sm:max-w-[78%] px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-soft",
        isUser ? "bg-primary text-primary-foreground rounded-br-md"
              : "bg-card border border-border text-foreground rounded-bl-md")}>
        {isThinking && msg.content === "" ? (
          <div className="flex items-center gap-2 py-1">
            <div className="flex gap-1">
              {[0, 1, 2].map((i) => (
                <span key={i} className="size-2 rounded-full bg-primary/70" style={{ animation: `bounce 1s ${i * 0.15}s infinite` }} />
              ))}
            </div>
            <span className="text-xs text-muted-foreground font-medium">{thinkingLabel}</span>
          </div>
        ) : (
          <FormattedText text={msg.content} />
        )}

        {streaming && msg.content !== "" && (
          <span className="inline-block w-1.5 h-4 bg-primary/60 ml-0.5 animate-pulse align-text-bottom" />
        )}

        {msg.citations && msg.citations.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {msg.citations.map((c) => (
              <button key={c.label} onClick={() => onCitation(c)} title={c.source}
                className="inline-flex items-center gap-1 text-xs font-semibold bg-accent/20 text-foreground px-2.5 py-1 rounded-full border border-accent/40 hover:bg-accent/40 transition-colors">
                ⚖️ {c.label}
              </button>
            ))}
          </div>
        )}

        {!isUser && !isGreeting && msg.content !== "" && !isThinking && (
          <div className="mt-3 flex flex-wrap gap-2">
            {msg.showPetition && (
              <button onClick={() => onPetition(msg.id)}
                className="inline-flex items-center gap-1.5 text-xs font-bold bg-gradient-accent text-accent-foreground px-3 py-1.5 rounded-xl hover:opacity-90 transition-opacity shadow-soft">
                <FileText className="size-3.5" /> {petitionLabel}
              </button>
            )}
            <button onClick={() => onSave(msg)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold bg-secondary text-secondary-foreground px-3 py-1.5 rounded-xl hover:bg-primary hover:text-primary-foreground transition-colors">
              <Bookmark className="size-3.5" /> Save case
            </button>
            <button onClick={() => onSpeak(msg)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold bg-secondary text-secondary-foreground px-3 py-1.5 rounded-xl hover:bg-primary hover:text-primary-foreground transition-colors">
              {isSpeaking ? <VolumeX className="size-3.5" /> : <Volume2 className="size-3.5" />}
              {isSpeaking ? "Stop" : "Listen"}
            </button>
            <button onClick={handleShare}
              className="inline-flex items-center gap-1.5 text-xs font-semibold bg-secondary text-secondary-foreground px-3 py-1.5 rounded-xl hover:bg-primary hover:text-primary-foreground transition-colors">
              <Share2 className="size-3.5" /> Share
            </button>
            <button onClick={() => { navigator.clipboard.writeText(msg.content); toast.success("Copied!"); }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold bg-secondary text-secondary-foreground px-3 py-1.5 rounded-xl hover:bg-primary hover:text-primary-foreground transition-colors">
              <Copy className="size-3.5" /> Copy
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const FormattedText = ({ text }: { text: string }) => {
  const parts = text.split("\n");
  return (
    <div className="space-y-1">
      {parts.map((line, i) => (
        <p key={i} className="text-pretty">
          {line.split(/(\*\*[^*]+\*\*)/g).map((seg, j) =>
            seg.startsWith("**") && seg.endsWith("**") ? (
              <strong key={j} className="font-bold">{seg.slice(2, -2)}</strong>
            ) : (<span key={j}>{seg}</span>),
          )}
        </p>
      ))}
    </div>
  );
};
