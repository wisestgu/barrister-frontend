export type RightCard = {
  id: string;
  category: "police" | "tenancy" | "work" | "consumer" | "court";
  emoji: string;
  title: string;
  body: string;
  cite: string;
};

export const RIGHTS: RightCard[] = [
  {
    id: "p1",
    category: "police",
    emoji: "🚓",
    title: "Police bail is FREE",
    body: "Never pay a kobo for bail at any police station. Demanding payment is bribery and you can report it.",
    cite: "Police Act 2020 §32",
  },
  {
    id: "p2",
    category: "police",
    emoji: "⏱️",
    title: "24-hour rule",
    body: "Police cannot detain you for more than 24 hours (or 48 if no court is within 40km) without charging you in court.",
    cite: "Constitution §35(4)",
  },
  {
    id: "p3",
    category: "police",
    emoji: "📵",
    title: "They cannot search your phone",
    body: "Police need a court warrant to search your phone, laptop or home except in active arrest with probable cause.",
    cite: "Constitution §37",
  },
  {
    id: "t1",
    category: "tenancy",
    emoji: "🏠",
    title: "Quit notice required",
    body: "Monthly tenant: 1 month notice. Yearly tenant: 6 months. Anything less is invalid.",
    cite: "Tenancy Law 2011 §13",
  },
  {
    id: "t2",
    category: "tenancy",
    emoji: "🔒",
    title: "No self-help eviction",
    body: "Landlord must obtain a court order before evicting. Locking you out or removing your goods is a crime.",
    cite: "Recovery of Premises Act",
  },
  {
    id: "w1",
    category: "work",
    emoji: "💼",
    title: "Salary on agreed date",
    body: "Employer must pay on the agreed date. Late wages can attract interest plus damages at the NIC.",
    cite: "Labour Act §15",
  },
  {
    id: "w2",
    category: "work",
    emoji: "📝",
    title: "Right to written contract",
    body: "Within 3 months of starting work, you are entitled to a written statement of terms and conditions.",
    cite: "Labour Act §7",
  },
  {
    id: "c1",
    category: "consumer",
    emoji: "🛒",
    title: "Defective goods refund",
    body: "You can demand refund or replacement for defective goods. FCCPC handles complaints against sellers.",
    cite: "FCCPA 2018 §131",
  },
  {
    id: "ct1",
    category: "court",
    emoji: "⚖️",
    title: "Right to a lawyer",
    body: "You have the right to a lawyer of your choice during questioning. Legal Aid Council provides free counsel for indigent defendants.",
    cite: "Constitution §36(6)",
  },
  {
    id: "c2",
    category: "consumer",
    emoji: "📱",
    title: "Online scam? Report to EFCC",
    body: "If you were defrauded online, report to EFCC at efcc.gov.ng or call 0809-326-3322. Keep all transaction records — screenshots, receipts, account numbers.",
    cite: "Cybercrimes Act 2015 §14",
  },
  {
    id: "c3",
    category: "consumer",
    emoji: "🏥",
    title: "Bad goods or services",
    body: "You can report defective products or poor service to FCCPC (Federal Competition and Consumer Protection Commission) at fccpc.gov.ng.",
    cite: "FCCPA 2018 §8",
  },
  {
    id: "ct2",
    category: "court",
    emoji: "🆓",
    title: "Free legal representation",
    body: "If you cannot afford a lawyer for a criminal case, the state must provide one free of charge. Legal Aid Council of Nigeria: 0908-740-3001.",
    cite: "Constitution §36(6)(c)",
  },
  {
    id: "ct3",
    category: "court",
    emoji: "⏳",
    title: "Right to speedy trial",
    body: "You have the right to be tried within a reasonable time. Indefinite remand without trial is unconstitutional.",
    cite: "Constitution §36(1)",
  },
  {
    id: "w3",
    category: "work",
    emoji: "🤰",
    title: "Maternity leave is mandatory",
    body: "Female employees are entitled to at least 12 weeks of maternity leave. Dismissing a woman for being pregnant is unlawful.",
    cite: "Labour Act §54-55",
  },
  {
    id: "p4",
    category: "police",
    emoji: "🤐",
    title: "Right to remain silent",
    body: "You do not have to answer any questions from the police. Say clearly: 'I am exercising my right to remain silent.' Anything you say CAN be used against you.",
    cite: "Constitution §36(11)",
  },
];

export const HOTLINES = [
  { name: "Police Emergency", number: "112", desc: "National emergency number" },
  { name: "NPF Complaint Response", number: "0805-700-0001", desc: "Police misconduct" },
  { name: "EFCC", number: "0809-326-3322", desc: "Fraud / financial crime" },
  { name: "NHRC", number: "0809-218-1111", desc: "Human rights violations" },
  { name: "Lagos DSVA", number: "0813-796-0048", desc: "Domestic & sexual violence" },
  { name: "Legal Aid Council", number: "0908-740-3001", desc: "Free legal aid" },
];
