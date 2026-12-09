export type ContentBlock = {
  type: "paragraph" | "heading" | "quote";
  text: string;
};

export type MagazineLang = "en" | "es" | "fr" | "de" | "ja" | "ru" | "zh" | "pt" | "ko" | "it" | "nl";

export type MagazineArticleTranslation = {
  title?: string;
  subtitle?: string;
  excerpt?: string;
  content?: ContentBlock[];
};

export type MagazineArticle = {
  id: number;
  slug: string;
  axis?: "capital" | "culture" | "systems" | "markets" | "experiments" | "geography" | "music" | "art" | "fashion" | "tools";
  category: string;
  contentType?: "SIGNAL" | "ARTICLE" | "REVIEW" | "MARKET" | "ADVANCED" | "DATA";
  mode?: "ENTRY" | "NATIVE" | "EXPERT";
  frame?: "OBSERVE" | "TEST" | "BREAKDOWN" | "POSITION" | "OPPORTUNITY";
  persona?: "OPERATOR" | "INSIDER" | "ANALYST" | "EXPERIMENTER" | "STRATEGIST";
  title: string;
  subtitle: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  excerpt: string;
  featured: boolean;
  image_url?: string;
  tags: string[];
  linkedArtists?: string[];
  content: ContentBlock[];
  monetization?: Array<
    "sponsorship" | "paid_review" | "affiliate" | "data_product" | "financial_integration" | "attention_funnel"
  >;
  translations?: Partial<Record<MagazineLang, MagazineArticleTranslation>>;
  relatedSlugs?: string[];
};

export const MAGAZINE_CATEGORIES = [
  "ALL",
  "PROFILES",
  "INTERVIEWS",
  "NEWS",
  "ESSAYS",
  "CULTURE",
  "TECHNOLOGY",
  "EVENTS",
  "MUSIC",
  "IDEAS",
  "PRODUCTS",
  "TOKENS",
  "DEFI",
  "FINANCE",
  "BLOCKCHAIN",
  "OSINT",
  "QUANTUM",
  "MIXTAPES",
] as const;

export type MagazineCategory = typeof MAGAZINE_CATEGORIES[number];

export const CATEGORY_MAP: Record<MagazineCategory, string | null> = {
  ALL: null,
  PROFILES: "PROFILE",
  INTERVIEWS: "INTERVIEW",
  NEWS: "NEWS",
  ESSAYS: "ESSAY",
  CULTURE: "CULTURE",
  TECHNOLOGY: "TECHNOLOGY",
  EVENTS: "EVENT",
  MUSIC: "MUSIC",
  IDEAS: "IDEAS",
  PRODUCTS: "PRODUCTS",
  TOKENS: "TOKENS",
  DEFI: "DEFI",
  FINANCE: "FINANCE",
  BLOCKCHAIN: "BLOCKCHAIN",
  OSINT: "OSINT",
  QUANTUM: "QUANTUM",
  MIXTAPES: null,
};

export const LANG_FLAGS: Record<MagazineLang, { src: string; label: string; alt: string }> = {
  en: { src: "https://api.grove.storage/8883d80723461c972aad73cc8abba4221b7804b30288f91467caa8dfff926fda", label: "EN", alt: "United States flag" },
  es: { src: "https://api.grove.storage/dfca4a7e3de4f8ad94fb5e918ab2b2d27b7cc512f2053003c3b3563b764fed8e", label: "ES", alt: "Mexico flag" },
  fr: { src: "https://api.grove.storage/73a1ec2b069df44b188fb9417adec9f421005399f81bb1d6ffb574b513aa3d0b", label: "FR", alt: "France flag" },
  de: { src: "https://api.grove.storage/54a98e5f04eb30f12d75ab753dfe2d86c86cb58768d1cc629ef28068b5c2b58d", label: "DE", alt: "Germany flag" },
  ja: { src: "https://api.grove.storage/ab3352410088c72d7233d420518884651f8b7ac29ce73c52a266ff3c4956dffe", label: "JA", alt: "Japan flag" },
  ru: { src: "https://api.grove.storage/ad5647ccd9c7bcd62e9b96a4850ff6307c453b7e93872ad473bf80b67c5baf40", label: "RU", alt: "Russia flag" },
  zh: { src: "https://api.grove.storage/65a214bc1fb53e85b8aed73275f4afc0101abce7f7af834d1ac091c506878987", label: "ZH", alt: "China flag" },
  pt: { src: "https://api.grove.storage/19df8afabf09e8c925e8c36f9133ae834668ac06c32c85a56bb4b562736cff30", label: "PT", alt: "Brazil flag" },
  ko: { src: "https://api.grove.storage/e4f6e038ae211a9f3e0debeadfe05abf69a3f37f2b9ad62eb925ebf0577885e6", label: "KO", alt: "South Korea flag" },
  it: { src: "https://api.grove.storage/7b7e1ceaf579f9b0e261d13844d62cc84c996833c14163457087777f8719cd61", label: "IT", alt: "Italy flag" },
  nl: { src: "https://api.grove.storage/874cea36a53287614205a3f7677a4631f6d0e92c886904726d160f74eca416f1", label: "NL", alt: "Netherlands flag" },
};
