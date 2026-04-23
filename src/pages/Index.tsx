import { useEffect, useRef, useState } from "react";
import { Scale, MessageCircle, Globe2, Send, ArrowRight, ShieldCheck, Mic, BookOpen, Folder, Heart, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { ChatInterface } from "@/components/ChatInterface";
import { RightsCards } from "@/components/RightsCards";
import { CaseTracker } from "@/components/CaseTracker";
import { LawyerDirectory } from "@/components/LawyerDirectory";
import { SOSButton } from "@/components/SOSButton";
import { FeatureDock, type DockSection } from "@/components/FeatureDock";
import { UI_COPY, type Lang } from "@/lib/i18n";

const Index = () => {
  const [lang, setLang] = useState<Lang>("pidgin");
  const [section, setSection] = useState<DockSection>("chat");
  const t = UI_COPY[lang];
  const workspaceRef = useRef<HTMLDivElement>(null);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    document.title = "Barrister Claude — Free Naija Legal Advisor in Pidgin, Hausa & Yoruba";
    const desc =
      "Free AI legal advisor for Nigerians. Voice-enabled chat in Pidgin, Hausa & Yoruba. Know your rights, track cases, find pro-bono lawyers, draft petition letters.";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", desc);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", window.location.origin + "/");
  }, []);

  const goTo = (s: DockSection) => {
    setSection(s);
    setTimeout(() => {
      workspaceRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/85 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <a href="#top" className="flex items-center gap-2 group">
            <div className="size-9 rounded-xl bg-gradient-primary flex items-center justify-center text-primary-foreground shadow-soft group-hover:scale-105 transition-transform">
              <Scale className="size-5" />
            </div>
            <div className="leading-tight">
              <div className="font-extrabold text-primary text-lg">Barrister Claude</div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground hidden sm:block">
                Naija Legal Advisor
              </div>
            </div>
          </a>
          <div className="hidden md:block">
            <LanguageSwitcher value={lang} onChange={setLang} />
          </div>
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="hidden sm:flex p-2 rounded-xl hover:bg-secondary transition-colors text-foreground"
            aria-label="Toggle dark mode"
          >
            {mounted && theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <Button onClick={() => goTo("chat")} size="sm" className="bg-primary hover:bg-primary/90 rounded-full font-semibold">
            {t.ctaPrimary}
            <ArrowRight className="size-3.5 ml-1" />
          </Button>
        </div>
        <div className="md:hidden border-t border-border px-4 py-2 flex justify-center">
          <LanguageSwitcher value={lang} onChange={setLang} variant="compact" />
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative bg-hero overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-30 pointer-events-none">
          <div className="absolute -top-32 -right-32 size-96 rounded-full bg-accent/20 blur-3xl" />
          <div className="absolute top-40 -left-32 size-96 rounded-full bg-primary/20 blur-3xl" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 pt-16 pb-12 lg:pt-24 lg:pb-20 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-3 py-1.5 rounded-full text-xs font-semibold mb-6 border border-border">
              <ShieldCheck className="size-3.5 text-primary" />
              <span>Powered by Claude · Built for Naija</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold leading-[1] text-balance text-primary mb-6">
              {t.headline1}
              <br />
              <span className="bg-gradient-accent bg-clip-text text-transparent">{t.headline2}</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-xl mb-8 text-pretty leading-relaxed">
              {t.subhead}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={() => goTo("chat")}
                size="lg"
                className="bg-gradient-accent text-accent-foreground hover:opacity-90 font-bold text-base rounded-2xl h-14 px-8 shadow-elevated hover:shadow-glow transition-shadow"
              >
                <Mic className="size-5 mr-1" />
                {t.ctaPrimary}
                <ArrowRight className="size-5 ml-1" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-2xl h-14 px-8 border-2 border-primary/20 hover:border-primary text-primary font-bold text-base"
                asChild
              >
                <a href="https://t.me/BarristerClaudeBot" target="_blank" rel="noreferrer">
                  <Send className="size-4 mr-2" />
                  {t.ctaTelegram}
                </a>
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {["🧑🏾", "👩🏾", "🧔🏾", "👵🏾"].map((e, i) => (
                    <div
                      key={i}
                      className="size-7 rounded-full bg-secondary border-2 border-background flex items-center justify-center text-sm"
                    >
                      {e}
                    </div>
                  ))}
                </div>
                <span>
                  <strong className="text-foreground">2,400+</strong> wahala solved this week
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-green-500 animate-pulse" />
                <span>Voice + 4 languages live</span>
              </div>
            </div>
          </div>

          {/* Hero card mockup */}
          <div className="lg:col-span-5 animate-fade-in-up" style={{ animationDelay: "200ms" }}>
            <HeroChatPreview lang={lang} />
          </div>
        </div>

        {/* Marquee */}
        <div className="border-y border-border bg-primary/5 py-3 overflow-hidden">
          <div className="flex gap-8 whitespace-nowrap animate-marquee text-xs sm:text-sm font-semibold text-primary/80">
            {[
              "📜 1999 Constitution",
              "🚓 Police Act 2020",
              "🏠 Tenancy Law",
              "💼 Labour Act",
              "🛡️ Cybercrimes Act",
              "⚖️ Recovery of Premises Act",
              "🏛️ EFCC Act",
              "📜 1999 Constitution",
              "🚓 Police Act 2020",
              "🏠 Tenancy Law",
              "💼 Labour Act",
              "🛡️ Cybercrimes Act",
              "⚖️ Recovery of Premises Act",
              "🏛️ EFCC Act",
            ].map((item, i) => (
              <span key={i} className="shrink-0">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Feature highlight tiles */}
      <section className="container mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: MessageCircle, label: "Voice chat", desc: "Speak Pidgin, Hausa, Yoruba", id: "chat" as const },
            { icon: BookOpen, label: "Know your rights", desc: "Swipeable law cards", id: "rights" as const },
            { icon: Folder, label: "Case tracker", desc: "Timeline of every step", id: "cases" as const },
            { icon: Heart, label: "Pro-bono lawyers", desc: "Find help in your state", id: "lawyers" as const },
          ].map((f, i) => (
            <button
              key={f.label}
              onClick={() => goTo(f.id)}
              className="group text-left bg-card border border-border rounded-3xl p-5 hover:border-primary hover:shadow-elevated transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="size-11 rounded-2xl bg-gradient-primary text-primary-foreground flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <f.icon className="size-5" />
              </div>
              <div className="font-extrabold text-primary mb-1">{f.label}</div>
              <div className="text-sm text-muted-foreground">{f.desc}</div>
            </button>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-primary text-primary-foreground py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-12 text-balance">{t.howTitle}</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[t.step1, t.step2, t.step3].map((step, i) => (
              <div key={i} className="relative">
                <div className="text-7xl font-black text-accent/40 leading-none mb-3">0{i + 1}</div>
                <p className="text-xl font-semibold text-pretty leading-snug">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workspace — interactive feature surface */}
      <section ref={workspaceRef} className="container mx-auto px-4 sm:px-6 py-16 lg:py-20 scroll-mt-20">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-secondary px-3 py-1.5 rounded-full text-xs font-semibold mb-4 text-secondary-foreground border border-border">
            <Globe2 className="size-3.5 text-primary" />
            Live workspace
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-primary mb-3 text-balance">
            Your personal Barrister
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-pretty mb-6">{t.disclaimer}</p>
          <div className="flex justify-center">
            <FeatureDock active={section} onSelect={setSection} />
          </div>
        </div>

        <div className="animate-fade-in" key={section}>
          {section === "chat" && <ChatInterface lang={lang} />}
          {section === "rights" && (
            <div className="max-w-3xl mx-auto">
              <RightsCards />
            </div>
          )}
          {section === "cases" && (
            <div className="max-w-3xl mx-auto">
              <CaseTracker onNewCase={() => setSection("chat")} />
            </div>
          )}
          {section === "lawyers" && (
            <div className="max-w-3xl mx-auto">
              <LawyerDirectory />
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 mt-auto">
        <div className="container mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Scale className="size-4 text-primary" />
            <span className="font-semibold text-primary">Barrister Claude</span>
            <span>·</span>
            <span>{t.footer}</span>
          </div>
          <LanguageSwitcher value={lang} onChange={setLang} variant="compact" />
        </div>
      </footer>

      <SOSButton />
    </div>
  );
};

const HeroChatPreview = ({ lang }: { lang: Lang }) => {
  const samples: Record<Lang, { q: string; a: string; cite: string }> = {
    pidgin: {
      q: "Police arrest my brother yesterday, dem never charge am.",
      a: "Dem no fit hold am pass 24 hours without charge. Police bail na FREE. Make I write petition?",
      cite: "Constitution §35(4)",
    },
    english: {
      q: "Police arrested my brother yesterday and haven't charged him.",
      a: "They cannot detain him beyond 24 hours without charge. Police bail is FREE. Shall I draft a petition?",
      cite: "Constitution §35(4)",
    },
    hausa: {
      q: "'Yan sanda sun kama ɗan'uwana jiya, ba a tuhume shi ba.",
      a: "Ba za su iya tsare shi sama da awa 24 ba. Belin 'yan sanda KYAUTA ne.",
      cite: "Kundin Tsarin Mulki §35(4)",
    },
    yoruba: {
      q: "Ọlọ́pàá mú arákùnrin mi lánàá, wọn kò sì fi ẹ̀sùn kankan kan.",
      a: "Wọn kò lè dá a dúró ju wákàtí 24 lọ. Bail ọlọpaa jẹ́ ọ̀fẹ́.",
      cite: "Òfin Orílẹ̀-èdè §35(4)",
    },
    igbo: {
      q: "Ndị uwe ojii jidere nwanne m ụnyaahụ, ha ebobeghị ya ebubo.",
      a: "Ha enweghị ike ijide ya karịa awa 24 n'enweghị ebubo. Bail bụ EFU. Ka m depụta akwụkwọ?",
      cite: "Ọchịchọ §35(4)",
    },
  };
  const s = samples[lang];
  return (
    <div className="relative">
      <div className="absolute -inset-4 bg-gradient-accent opacity-20 blur-3xl rounded-full" />
      <div className="relative bg-card rounded-3xl shadow-elevated border border-border p-5 max-w-md mx-auto">
        <div className="flex items-center gap-3 mb-4 pb-4 border-b border-border">
          <div className="size-11 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground">
            <Scale className="size-5" />
          </div>
          <div>
            <div className="font-bold text-sm">Barrister Claude</div>
            <div className="text-xs text-muted-foreground flex items-center gap-1.5">
              <span className="relative flex size-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-green-500" />
              </span>
              Online
            </div>
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex justify-end">
            <div className="max-w-[80%] bg-primary text-primary-foreground p-3 rounded-2xl rounded-br-md text-sm">
              {s.q}
            </div>
          </div>
          <div className="flex justify-start">
            <div className="max-w-[85%] bg-secondary p-3 rounded-2xl rounded-bl-md text-sm border border-border">
              {s.a}
              <div className="mt-2">
                <span className="inline-flex items-center gap-1 text-xs font-bold bg-accent/30 text-foreground px-2 py-1 rounded-full border border-accent/50">
                  📜 {s.cite}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
