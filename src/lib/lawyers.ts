export type Lawyer = {
  id: string;
  name: string;
  firm: string;
  state: string;
  specialty: ("Criminal" | "Tenancy" | "Labour" | "Family" | "Cybercrime" | "Human Rights")[];
  yearsExperience: number;
  proBono: boolean;
  rating: number;
  languages: ("English" | "Pidgin" | "Hausa" | "Yoruba" | "Igbo")[];
  phone: string;
  email?: string;
};

// Demo directory. Backend dev: replace with /api/lawyers from a verified NBA-linked DB.
export const LAWYERS: Lawyer[] = [
  { id: "l1", name: "Adaeze Okafor, Esq.", firm: "Okafor & Partners", state: "Lagos", specialty: ["Criminal", "Human Rights"], yearsExperience: 12, proBono: true, rating: 4.9, languages: ["English", "Pidgin", "Igbo"], phone: "+234-803-000-1111" },
  { id: "l2", name: "Bashir Ibrahim, SAN", firm: "Ibrahim Chambers", state: "FCT", specialty: ["Criminal", "Cybercrime"], yearsExperience: 22, proBono: false, rating: 4.8, languages: ["English", "Hausa"], phone: "+234-803-000-2222" },
  { id: "l3", name: "Funke Adebayo", firm: "Adebayo Legal", state: "Oyo", specialty: ["Tenancy", "Family"], yearsExperience: 8, proBono: true, rating: 4.7, languages: ["English", "Yoruba"], phone: "+234-803-000-3333" },
  { id: "l4", name: "Chinedu Eze", firm: "Eze & Co.", state: "Rivers", specialty: ["Labour", "Human Rights"], yearsExperience: 10, proBono: true, rating: 4.6, languages: ["English", "Pidgin", "Igbo"], phone: "+234-803-000-4444" },
  { id: "l5", name: "Hauwa Yusuf", firm: "Yusuf Solicitors", state: "Kano", specialty: ["Family", "Tenancy"], yearsExperience: 9, proBono: true, rating: 4.5, languages: ["English", "Hausa"], phone: "+234-803-000-5555" },
  { id: "l6", name: "Tunde Williams", firm: "Williams & Sons", state: "Lagos", specialty: ["Cybercrime", "Criminal"], yearsExperience: 15, proBono: false, rating: 4.8, languages: ["English", "Yoruba"], phone: "+234-803-000-6666" },
  { id: "l7", name: "Grace Mbeki", firm: "Legal Aid NG", state: "Enugu", specialty: ["Human Rights", "Criminal"], yearsExperience: 7, proBono: true, rating: 4.7, languages: ["English", "Igbo"], phone: "+234-803-000-7777" },
  { id: "l8", name: "Ahmed Musa", firm: "Musa Legal", state: "Kaduna", specialty: ["Tenancy", "Labour"], yearsExperience: 11, proBono: true, rating: 4.6, languages: ["English", "Hausa"], phone: "+234-803-000-8888" },
];

export const STATES = ["All", ...Array.from(new Set(LAWYERS.map((l) => l.state)))];
export const SPECIALTIES = ["All", "Criminal", "Tenancy", "Labour", "Family", "Cybercrime", "Human Rights"] as const;
