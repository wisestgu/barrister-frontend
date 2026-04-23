export type Lang = "pidgin" | "english" | "hausa" | "yoruba" | "igbo";

export const LANGUAGES: { id: Lang; label: string; flag: string; nativeName: string }[] = [
  { id: "pidgin", label: "Pidgin", flag: "🇳🇬", nativeName: "Naija" },
  { id: "yoruba", label: "Yoruba", flag: "🇳🇬", nativeName: "Yorùbá" },
  { id: "igbo", label: "Igbo", flag: "🇳🇬", nativeName: "Igbo" },
  { id: "hausa", label: "Hausa", flag: "🇳🇬", nativeName: "Hausa" },
  { id: "english", label: "English", flag: "🇬🇧", nativeName: "English" },
];

type Copy = {
  tagline: string; headline1: string; headline2: string; subhead: string;
  ctaPrimary: string; ctaTelegram: string; inputPlaceholder: string;
  send: string; voice: string; petition: string; thinking: string; greeting: string;
  prompt1: string; prompt2: string; prompt3: string; prompt4: string;
  disclaimer: string;
  feature1Title: string; feature1Body: string;
  feature2Title: string; feature2Body: string;
  feature3Title: string; feature3Body: string;
  howTitle: string; step1: string; step2: string; step3: string; footer: string;
};

const pidgin: Copy = {
  tagline: "Free legal advisor for every Naija pesin",
  headline1: "Sabi your rights.",
  headline2: "For free.",
  subhead: "Talk your wahala for Pidgin, Hausa, Igbo or Yoruba. Barrister Claude go break am down, tell you wetin to do, and even write the letter for you.",
  ctaPrimary: "Ask Barrister Claude",
  ctaTelegram: "Try on Telegram",
  inputPlaceholder: "Type your problem… e.g. Police arrest my brother",
  send: "Send",
  voice: "Hold to talk",
  petition: "Write petition letter",
  thinking: "Barrister dey think…",
  greeting: "How far! I be Barrister Claude. Tell me wetin happen — police, landlord, work, anything. I go yarn you your rights.",
  prompt1: "Police hold me for road",
  prompt2: "Landlord wan throw me commot",
  prompt3: "Boss no pay my salary",
  prompt4: "Person scam me online",
  disclaimer: "Na guidance only. For serious matter, find lawyer.",
  feature1Title: "Plain Pidgin", feature1Body: "No grammar, no jargon. Wetin you talk na wetin Barrister go answer.",
  feature2Title: "Cite the law", feature2Body: "Every answer dey come with the exact section of Constitution, Police Act, or Tenancy Law.",
  feature3Title: "Auto-letter", feature3Body: "One click, Barrister go draft petition letter to DPO, landlord, or HR for you.",
  howTitle: "How e dey work", step1: "Talk or type your problem", step2: "Barrister yarn you your rights + steps", step3: "Download or send the letter",
  footer: "Made with love for Naija. Unilag Claude Hackathon.",
};

const english: Copy = {
  tagline: "Free legal advisor for every Nigerian",
  headline1: "Know your rights.",
  headline2: "For free.",
  subhead: "Describe your case in plain language. Barrister Claude breaks down your rights, your next steps, and even drafts the letter for you.",
  ctaPrimary: "Ask Barrister Claude", ctaTelegram: "Try on Telegram",
  inputPlaceholder: "Type your problem… e.g. Police arrested my brother",
  send: "Send", voice: "Hold to talk", petition: "Draft petition letter",
  thinking: "Barrister is thinking…",
  greeting: "Hi, I'm Barrister Claude. Tell me what happened — police, landlord, work, anything. I'll explain your rights.",
  prompt1: "Police stopped me on the road", prompt2: "My landlord wants to evict me",
  prompt3: "My boss hasn't paid my salary", prompt4: "I was scammed online",
  disclaimer: "Guidance only. For serious matters, consult a lawyer.",
  feature1Title: "Plain language", feature1Body: "No jargon. Ask in your own words and get clear, useful answers.",
  feature2Title: "Cites the law", feature2Body: "Every answer references the exact Constitution, Police Act, or Tenancy Law section.",
  feature3Title: "Auto-letter", feature3Body: "One click drafts a formal petition to the DPO, landlord, or HR.",
  howTitle: "How it works", step1: "Speak or type your problem", step2: "Get your rights + clear next steps", step3: "Download or send the letter",
  footer: "Built with love for Nigeria. Unilag Claude Hackathon.",
};

const hausa: Copy = {
  tagline: "Mai shawara ta shari'a kyauta ga kowa",
  headline1: "San hakkokinka.", headline2: "Kyauta.",
  subhead: "Yi bayanin matsalarka. Barrister Claude zai bayyana hakkokinka, matakai na gaba, har ma ya rubuta wasika.",
  ctaPrimary: "Tambayi Barrister Claude", ctaTelegram: "Gwada akan Telegram",
  inputPlaceholder: "Rubuta matsalarka…", send: "Aika", voice: "Riƙe ka yi magana",
  petition: "Rubuta wasiƙar koke", thinking: "Barrister yana tunani…",
  greeting: "Sannu! Ni ne Barrister Claude. Faɗa min abin da ya faru — 'yan sanda, mai gida, aiki, komai.",
  prompt1: "'Yan sanda sun tsayar da ni", prompt2: "Mai gida yana son fitar da ni",
  prompt3: "Maigida bai biya ni albashi ba", prompt4: "An yaudare ni ta intanet",
  disclaimer: "Shawara ce kawai. Don manyan al'amura, nemi lauya.",
  feature1Title: "Harshe mai sauƙi", feature1Body: "Babu rikitarwa. Tambaya da kalmominka, sami amsa bayyananniya.",
  feature2Title: "Doka", feature2Body: "Kowace amsa tana nuni ga ainihin sashin doka.",
  feature3Title: "Wasiƙa ta atomatik", feature3Body: "Danna ɗaya don rubuta wasiƙar koke.",
  howTitle: "Yadda yake aiki", step1: "Faɗa ko rubuta matsalarka", step2: "Sami hakkokinka da matakai", step3: "Sauke ko aika wasiƙa",
  footer: "An yi shi da soyayya don Najeriya.",
};

const yoruba: Copy = {
  tagline: "Agbẹjọrọ ọfẹ fun gbogbo ọmọ Naijiria",
  headline1: "Mọ ẹtọ rẹ.", headline2: "Ọfẹ ni.",
  subhead: "Sọ ọrọ rẹ ní èdè tí o yé. Barrister Claude á ṣàlàyé ẹ̀tọ́ rẹ, ìgbésẹ̀ tó kàn, kódà yóò kọ lẹ́tà náà fún ọ.",
  ctaPrimary: "Bi Barrister Claude leere", ctaTelegram: "Gbiyanju lori Telegram",
  inputPlaceholder: "Tẹ́ ọrọ rẹ wọlé…", send: "Firanṣẹ́", voice: "Mu ki o sọrọ",
  petition: "Kọ lẹ́tà ìfìmọ̀", thinking: "Barrister ń ronú…",
  greeting: "Ẹ kú àbọ̀! Èmi ni Barrister Claude. Sọ ohun tó ṣẹlẹ̀ — ọlọ́pàá, onílé, iṣẹ́, ohunkóhun.",
  prompt1: "Ọlọ́pàá dúró mi lójú ọ̀nà", prompt2: "Onílé fẹ́ lé mi jáde",
  prompt3: "Ọ̀gá mi kò san owó oṣù mi", prompt4: "Wọ́n rẹ́ mi jẹ lórí ayélujára",
  disclaimer: "Ìmọ̀ràn nikan ni. Fún ọ̀rọ̀ pàtàkì, wá agbẹjọrọ.",
  feature1Title: "Èdè tí o yé", feature1Body: "Kò sí àwọn ọ̀rọ̀ líle. Béèrè bí o ṣe lè, gba ìdáhùn tó tọ́.",
  feature2Title: "Ìtọ́kasí òfin", feature2Body: "Ìdáhùn kọ̀ọ̀kan ní apá òfin tí ó tọ́.",
  feature3Title: "Lẹ́tà aládàáṣe", feature3Body: "Tẹ̀ ẹ̀ẹ̀kan, Barrister kọ lẹ́tà ìfìmọ̀ fún ọ.",
  howTitle: "Bí ó ṣe ń ṣiṣẹ́", step1: "Sọ tàbí tẹ ọ̀rọ̀ rẹ", step2: "Gba ẹ̀tọ́ rẹ àti ìgbésẹ̀", step3: "Gba lẹ́tà náà",
  footer: "A fi ìfẹ́ ṣe é fún Naijiria.",
};

const igbo: Copy = {
  ...pidgin,
  tagline: "Ọkàiwu Claude — n'efu",
  headline1: "Mara Ikike Gị.", headline2: "N'efu.",
  subhead: "Kọwaa nsogbu gị n'asụsụ Igbo. Barrister Claude ga-akọwa ikike gị, gwa gị ihe ị ga-eme, ma depụta akwụkwọ maka gị.",
  ctaPrimary: "Bido Ugbu A", ctaTelegram: "Nwaa na Telegram",
  inputPlaceholder: "Dee nsogbu gị n'Igbo…", send: "Zipu", voice: "Jide kwuo okwu",
  petition: "Depụta Akwụkwọ", thinking: "Barrister na-eche…",
  greeting: "Ndewo! Abụ m Barrister Claude. Gwa m ihe mere — ndị uwe ojii, eze ụlọ, ọrụ, ihe ọ bụla. M ga-akọwara gị ikike gị.",
  prompt1: "Ndị uwe ojii jidere m", prompt2: "Eze ụlọ chọrọ ịchụpụ m",
  prompt3: "Oga m akwụghị m ụgwọ ọnwa", prompt4: "Onye aghụghọ ghọgburu m n'ịntanetị",
  disclaimer: "Ndụmọdụ nke iwu izugbe. Maka okwu siri ike, chọta ọkàiwu.",
  feature1Title: "Asụsụ dị mfe", feature1Body: "Enweghị okwu siri ike. Jụọ n'okwu nke gị, nweta azịza doro anya.",
  feature2Title: "Akpọpụta iwu", feature2Body: "Azịza ọ bụla na-egosi nkeji nke iwu kwesịrị ekwesị.",
  feature3Title: "Akwụkwọ akpaaka", feature3Body: "Pịa otu, Barrister ga-edepụta akwụkwọ arịrịọ.",
  howTitle: "Otu ọ si arụ ọrụ", step1: "Kwuo ma ọ bụ dee nsogbu gị", step2: "Nweta ikike gị na nzọụkwụ", step3: "Budata ma ọ bụ zipu akwụkwọ ahụ",
  footer: "Eji ịhụnanya mee maka Naịjirịa.",
};

export const UI_COPY: Record<Lang, Copy> = { pidgin, english, hausa, yoruba, igbo };
