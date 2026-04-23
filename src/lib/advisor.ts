import type { Lang } from "./i18n";

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  citations?: { label: string; source: string }[];
  showPetition?: boolean;
  petitionType?: "police" | "landlord" | "employer" | "general";
  timestamp: number;
};

type Topic = "police" | "landlord" | "employer" | "scam" | "general";

const LANG_MAP: Record<Lang, string> = {
  pidgin: "pidgin",
  english: "en",
  yoruba: "yoruba",
  igbo: "pidgin",
  hausa: "hausa",
};

const TOPIC_KEYWORDS: { topic: Topic; keywords: string[] }[] = [
  { topic: "police", keywords: ["police", "arrest", "officer", "station", "dpo", "soja", "yan sanda", "ọlọpaa", "ndị uwe ojii", "kama", "jide"] },
  { topic: "landlord", keywords: ["landlord", "rent", "evict", "house", "tenancy", "quit", "onile", "eze ụlọ", "mai gida"] },
  { topic: "employer", keywords: ["salary", "boss", "work", "fired", "sack", "employer", "wages", "albashi", "ọrụ", "oga", "ụgwọ"] },
  { topic: "scam", keywords: ["scam", "fraud", "419", "money", "transfer", "online", "efcc", "ghọgburu"] },
];

function classifyTopic(text: string): Topic {
  const t = text.toLowerCase();
  for (const { topic, keywords } of TOPIC_KEYWORDS) {
    if (keywords.some((k) => t.includes(k))) return topic;
  }
  return "general";
}

function topicToCaseType(topic: Topic): string {
  const map: Record<Topic, string> = {
    police: "police", landlord: "landlord", employer: "workplace", scam: "efcc", general: "general",
  };
  return map[topic];
}

function topicToPetitionType(topic: Topic): ChatMessage["petitionType"] {
  if (topic === "scam") return "general";
  return topic as ChatMessage["petitionType"];
}

// ─── REAL BACKEND CALL (SSE streaming) ─────────────────────────────
export async function getAdvisorResponse(
  message: string,
  lang: Lang,
  onChunk?: (partial: string) => void,
): Promise<{ content: string; citations: { label: string; source: string }[]; showPetition: boolean; petitionType: ChatMessage["petitionType"] }> {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const internalSecret = import.meta.env.VITE_INTERNAL_SECRET;
  const topic = classifyTopic(message);

  if (backendUrl && internalSecret) {
    try {
      const response = await fetch(`${backendUrl}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Internal-Secret": internalSecret },
        body: JSON.stringify({ message, language: LANG_MAP[lang], caseType: topicToCaseType(topic) }),
        signal: AbortSignal.timeout(30000),
      });
      if (!response.ok) throw new Error(`Backend error: ${response.status}`);
      const reader = response.body?.getReader();
      if (!reader) throw new Error("No response body");
      const decoder = new TextDecoder();
      let fullContent = "";
      let buffer = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const raw = line.slice(6).trim();
          if (!raw) continue;
          try {
            const parsed = JSON.parse(raw);
            if (parsed.done) break;
            if (parsed.text) {
              fullContent += parsed.text;
              onChunk?.(fullContent);
            }
          } catch { /* ignore */ }
        }
      }
      if (fullContent) {
        const citationPattern = /\*\*(?:Section|Article|S\.|Abala|Nkeji|Sashe|Chapter|Babi|Isi)\s*[^*]+\*\*/gi;
        const citations: { label: string; source: string }[] = [];
        const matches = fullContent.match(citationPattern) ?? [];
        for (const m of matches) {
          const label = m.replace(/\*\*/g, "").trim();
          if (!citations.find((c) => c.label === label)) {
            citations.push({ label, source: "Nigerian Law" });
          }
        }
        const hasPetitionTrigger = /letter|petition|write|dpo|complaint|court|formal|demand|wasiƙa|lẹ́tà|akwụkwọ/i.test(fullContent);
        return { content: fullContent, citations, showPetition: hasPetitionTrigger, petitionType: topicToPetitionType(topic) };
      }
    } catch (err) {
      console.warn("Backend unavailable, using demo mode:", err);
    }
  }

  // ─── DEMO FALLBACK with simulated streaming ─────────────────────
  const mock = getMockResponse(message, lang, topic);
  if (onChunk) await simulateStream(mock.content, onChunk);
  return mock;
}

async function simulateStream(text: string, onChunk: (partial: string) => void): Promise<void> {
  return new Promise((resolve) => {
    let i = 0;
    const tick = () => {
      if (i >= text.length) { resolve(); return; }
      const step = Math.floor(Math.random() * 5) + 2;
      i = Math.min(i + step, text.length);
      onChunk(text.slice(0, i));
      setTimeout(tick, 12);
    };
    setTimeout(tick, 700);
  });
}

function getMockResponse(message: string, lang: Lang, topic: Topic) {
  const responses = MOCK_RESPONSES[topic] ?? MOCK_RESPONSES.general;
  const langKey = (lang === "igbo" ? "igbo" : lang === "english" ? "en" : lang) as keyof typeof responses;
  const r = (responses[langKey] ?? responses["pidgin"]) as { content: string; citations: { label: string; source: string }[] };
  return {
    content: r.content,
    citations: r.citations,
    showPetition: true,
    petitionType: topicToPetitionType(topic),
  };
}

type LangResponses = {
  pidgin: { content: string; citations: { label: string; source: string }[] };
  en: { content: string; citations: { label: string; source: string }[] };
  yoruba: { content: string; citations: { label: string; source: string }[] };
  igbo: { content: string; citations: { label: string; source: string }[] };
  hausa: { content: string; citations: { label: string; source: string }[] };
};

const MOCK_RESPONSES: Record<Topic, LangResponses> = {
  police: {
    pidgin: { content: `E good say you come here. Make I explain your rights clearly.\n\n**Your Constitutional Rights:**\n\n**Section 35(1) of the 1999 Constitution** say no person fit be deprived of him personal liberty except in certain cases wey the law specify.\n\n**Section 35(3)** say any person wey dem arrest must be told promptly — in language wey e understand — the reasons for him arrest.\n\n**Section 10 of the Police Act 2020** say every arrested person get right to be brought before a court within **24 hours**.\n\n**Wetin you suppose do:**\n1. Quietly ask the officer: "What specific offence am I being detained for?"\n2. Request to call your lawyer or family member immediately\n3. Do NOT sign any statement without a lawyer present\n4. Write down names and badge numbers of all officers\n5. Police bail is **FREE** — never pay anybody\n\nI fit write formal petition letter go the DPO. You want make I do am?`, citations: [{ label: "Section 35(1)", source: "1999 Constitution" }, { label: "Section 10", source: "Police Act 2020" }] },
    en: { content: `I understand your concern. Let me explain your rights clearly.\n\n**Section 35(1) of the 1999 Constitution** states that no person shall be deprived of personal liberty except in specific circumstances defined by law.\n\n**Section 35(3)** requires that any arrested person must be informed promptly, in a language they understand, of the reasons for their arrest.\n\n**Section 10 of the Police Act 2020** mandates that every arrested person must be brought before a court within **24 hours**.\n\n**What you should do now:**\n1. Calmly ask the officer: "What specific offence am I being detained for?"\n2. Request your right to contact a lawyer or family member\n3. Do NOT sign any document without legal representation\n4. Record names and badge numbers of all officers involved\n5. Police bail is **FREE** by law — never pay for it\n\nI can draft a formal petition letter to the DPO. Would you like me to?`, citations: [{ label: "Section 35(1)", source: "1999 Constitution" }, { label: "Section 10", source: "Police Act 2020" }] },
    yoruba: { content: `**Abala 35(1)** sọ pé kò sí ẹni tí a lè fi sẹ́wọ̀n láìsí idi tó péye. **Abala 10 ti Police Act 2020** sọ pé ẹni tí wọ́n mú gbọdọ̀ farahàn níwájú ilé ẹjọ́ láàárín **wákàtí 24**. Bail ọlọ́pàá jẹ́ **ọ̀fẹ́**. Mo lè kọ lẹta sí DPO fún ọ.`, citations: [{ label: "Abala 35(1)", source: "Òfin 1999" }] },
    igbo: { content: `**Nkeji 35(1) nke Ọchịchọ 1999** na-ekwu na ọ nweghị onye enwere ike ichekwa n'enweghị ezi ihe. **Nkeji 10 nke Police Act 2020** na-ekwu na onye ejidere ya ga-anọọ ka a kpọtara ya n'ụlọ ikpe n'ime **awa 24**. Bail bụ **efu**. Nwere ike ide akwụkwọ arịrịọ gaa DPO.`, citations: [{ label: "Nkeji 35(1)", source: "Ọchịchọ 1999" }] },
    hausa: { content: `**Sashe na 35(1)** ya ce ba za a iya tsare mutum ba sai dai bisa doka. **Sashe na 10 na Police Act 2020** ya ce a kawo wanda aka kama gaban kotu cikin **sa'o'i 24**. Belin 'yan sanda **KYAUTA** ne. Zan iya rubuta wasika zuwa DPO.`, citations: [{ label: "Sashe na 35(1)", source: "Kundin 1999" }] },
  },
  landlord: {
    pidgin: { content: `Your landlord problem get solution.\n\n**Section 13 of the Tenancy Law of Lagos State 2011** say landlord must give proper notice:\n- Monthly rent: **1 month notice**\n- Yearly rent: **6 months notice**\n\n**Recovery of Premises Act** give only the court power to evict tenant — no landlord fit carry out self-help eviction.\n\nI fit write the formal letter to your landlord. You want am?`, citations: [{ label: "Section 13", source: "Tenancy Law 2011" }] },
    en: { content: `Your landlord situation has legal remedies.\n\n**Section 13 of the Tenancy Law 2011** requires:\n- Monthly tenancy: **1 month's notice**\n- Annual tenancy: **6 months' notice**\n\nThe **Recovery of Premises Act** grants only courts the power to order eviction. I can draft a formal letter to your landlord.`, citations: [{ label: "Section 13", source: "Tenancy Law 2011" }] },
    yoruba: { content: `**Abala 13 ti Tenancy Law 2011** sọ pé ológbò ilé gbọdọ̀ fúnni ní ìkìlọ̀ tó péye. Mo lè kọ lẹta kan sí ológbò ilé rẹ.`, citations: [{ label: "Abala 13", source: "Tenancy Law 2011" }] },
    igbo: { content: `**Nkeji 13 nke Tenancy Law 2011** na-ekwu na eze ụlọ ga-enye nkwuputa kwesịrị ekwesị tupu ịchụpụ. Nwere ike ide akwụkwọ gaa eze ụlọ gị.`, citations: [{ label: "Nkeji 13", source: "Tenancy Law 2011" }] },
    hausa: { content: `**Sashe na 13 na Tenancy Law 2011** ya ce mai gida dole ya ba da sanarwa. Zan iya rubuta wasika zuwa ga mai gida.`, citations: [{ label: "Sashe na 13", source: "Tenancy Law 2011" }] },
  },
  employer: {
    pidgin: { content: `**Section 7 of the Labour Act** say every employee get right to written statement of employment terms within 3 months.\n\n**Section 11** protect against wrongful dismissal.\n\nFor unpaid salary: **Section 9** say employer must pay on agreed date. I fit write demand letter to your employer.`, citations: [{ label: "Section 7", source: "Labour Act" }, { label: "Section 11", source: "Labour Act" }] },
    en: { content: `**Section 7 of the Labour Act** entitles every employee to a written statement of employment terms within 3 months.\n\n**Section 11** protects against wrongful dismissal. **Section 9** requires payment on the agreed date. I can draft the formal demand letter for you.`, citations: [{ label: "Section 7", source: "Labour Act" }, { label: "Section 9", source: "Labour Act" }] },
    yoruba: { content: `**Abala 7 ti Labour Act** sọ pé gbogbo òṣìṣẹ́ ní ẹtọ. Mo lè kọ lẹta sí HR.`, citations: [{ label: "Abala 7", source: "Labour Act" }] },
    igbo: { content: `**Nkeji 7 nke Labour Act** na-ekwu na onye ọrụ ọ bụla nwere ikike. Nwere ike ide akwụkwọ gaa ụlọ ọrụ gị.`, citations: [{ label: "Nkeji 7", source: "Labour Act" }] },
    hausa: { content: `**Sashe na 7 na Labour Act** ya ce kowane ma'aikaci yana da haƙƙin. Zan iya rubuta wasika zuwa HR.`, citations: [{ label: "Sashe na 7", source: "Labour Act" }] },
  },
  scam: {
    pidgin: { content: `EFCC matter serious but your rights still dey.\n\n**Section 29 of the EFCC Act 2004** say before EFCC can freeze your account, dem need court order.\n\n**Section 36(11) Constitution** — Right to remain silent. Do NOT speak to EFCC officers without a lawyer present. I fit help you write formal response letter.`, citations: [{ label: "Section 29", source: "EFCC Act 2004" }, { label: "Section 36(11)", source: "1999 Constitution" }] },
    en: { content: `EFCC matters are serious, but you have strong constitutional protections.\n\n**Section 29 of the EFCC Act 2004** requires a valid court order before any account freeze.\n\n**Section 36(11)** — Right to silence. Do not speak to EFCC officers without your lawyer present. I can draft a formal legal response.`, citations: [{ label: "Section 29", source: "EFCC Act 2004" }, { label: "Section 36(11)", source: "1999 Constitution" }] },
    yoruba: { content: `Yọ kúrò nínú kíkọ̀ pẹ̀lú EFCC láìsí agbẹjọro. **Abala 36(11)** ní ẹtọ láti pa ọ̀rọ̀ dákẹ́.`, citations: [{ label: "Abala 36(11)", source: "Òfin 1999" }] },
    igbo: { content: `**Nkeji 36(11)** na-enye gị ikike icha ọnụ. Ekwekwala onye EFCC ọ bụla okwu n'enweghị ọkàiwu.`, citations: [{ label: "Nkeji 36(11)", source: "Ọchịchọ 1999" }] },
    hausa: { content: `**Sashe na 36(11)** yana ba ka haƙƙin yin shiru. Kada ka yi magana da EFCC ba tare da lauya ba.`, citations: [{ label: "Sashe na 36(11)", source: "Kundin 1999" }] },
  },
  general: {
    pidgin: { content: `As a Nigerian citizen, **Chapter IV of the 1999 Constitution** contain your Fundamental Human Rights:\n\n**Section 33** — Right to Life\n**Section 34** — Right to Dignity\n**Section 35** — Personal Liberty\n**Section 36** — Fair Hearing\n**Section 37** — Right to Privacy\n\nWetin specifically you want make I help you with?`, citations: [{ label: "Chapter IV", source: "1999 Constitution" }] },
    en: { content: `As a Nigerian citizen, you are protected by Fundamental Human Rights under **Chapter IV of the 1999 Constitution**:\n\n**Section 33** — Right to Life\n**Section 34** — Right to Dignity\n**Section 35** — Personal Liberty (max 24hrs without charge)\n**Section 36** — Fair Hearing\n**Section 37** — Privacy\n\nWhat specific legal matter can I assist you with?`, citations: [{ label: "Chapter IV", source: "1999 Constitution" }] },
    yoruba: { content: `**Orí IV ti Òfin 1999** ní ibi tí àwọn Ẹtọ Ènìyàn Jíjinlẹ̀ rẹ wà. Kí ni ìṣòro rẹ pàtó?`, citations: [{ label: "Orí IV", source: "Òfin 1999" }] },
    igbo: { content: `**Isi IV nke Ọchịchọ 1999** nchekwa ikike gị niile. Gịnị bụ nsogbu gị?`, citations: [{ label: "Isi IV", source: "Ọchịchọ 1999" }] },
    hausa: { content: `**Babi na IV na Kundin 1999** yana ɗauke da haƙƙoƙinka. Mene ne matsalar ka?`, citations: [{ label: "Babi na IV", source: "Kundin 1999" }] },
  },
};

// ─── PETITION GENERATION ────────────────────────────────────────────
export async function generatePetitionFromBackend(
  caseDescription: string,
  caseType: string,
  lang: Lang,
  recipientName: string,
  recipientTitle: string,
  recipientOffice: string,
): Promise<string> {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const internalSecret = import.meta.env.VITE_INTERNAL_SECRET;
  if (backendUrl && internalSecret) {
    try {
      const response = await fetch(`${backendUrl}/api/generate-letter`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Internal-Secret": internalSecret },
        body: JSON.stringify({
          caseDescription, recipientName, recipientTitle, recipientOffice,
          language: LANG_MAP[lang], letterType: "petition", caseType,
        }),
        signal: AbortSignal.timeout(30000),
      });
      if (response.ok) {
        const data = await response.json();
        if (data.letter || data.content) return data.letter || data.content;
      }
    } catch (err) {
      console.warn("Letter backend unavailable, using template:", err);
    }
  }
  return generateLocalPetition(caseType, recipientName, recipientTitle, recipientOffice, caseDescription);
}

function generateLocalPetition(
  caseType: string,
  recipientName: string,
  recipientTitle: string,
  recipientOffice: string,
  description: string,
): string {
  const date = new Date().toLocaleDateString("en-NG", { day: "numeric", month: "long", year: "numeric" });
  const subjects: Record<string, string> = {
    police: "COMPLAINT OF UNLAWFUL ARREST AND DETENTION",
    landlord: "FORMAL NOTICE — TENANT RIGHTS VIOLATION",
    workplace: "FORMAL COMPLAINT — EMPLOYMENT RIGHTS VIOLATION",
    employer: "FORMAL COMPLAINT — EMPLOYMENT RIGHTS VIOLATION",
    efcc: "FORMAL RESPONSE — EFCC MATTER",
    scam: "FORMAL COMPLAINT — CYBERCRIME",
    general: "FORMAL COMPLAINT — VIOLATION OF FUNDAMENTAL RIGHTS",
  };
  const subject = subjects[caseType] || subjects.general;
  return `${date}

${recipientTitle},
${recipientName},
${recipientOffice}.

RE: ${subject}

Dear Sir/Madam,

I write to formally bring to your attention the following matter which constitutes a violation of my fundamental rights as guaranteed under the Constitution of the Federal Republic of Nigeria 1999 (as amended).

FACTS OF THE MATTER:
${description}

LEGAL BASIS:
The above actions violate my rights under the relevant provisions of Nigerian law, including but not limited to the 1999 Constitution (Chapter IV), the Police Act 2020, and other applicable statutes.

RELIEF SOUGHT:
I hereby demand immediate action to remedy this situation and ensure full compliance with the constitutional rights of Nigerian citizens.

I expect a response within 7 working days, failing which I shall have no option but to escalate this matter to the appropriate legal authority without further notice.

Yours faithfully,

[Your Full Name]
[Your Address]
[Your Phone Number]
${date}`;
}

// Backward compatibility for any existing callers
export function generatePetition(petitionType: string, _context: string): string {
  return generateLocalPetition(petitionType, "The Relevant Authority", "Sir/Madam", "Nigeria", _context || "As described in our conversation above.");
}
