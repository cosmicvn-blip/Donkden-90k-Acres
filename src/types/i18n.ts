export type LanguageMode = 'vi' | 'en' | 'bilingual';

export interface LocalizedString {
  en: string;
  vi: string;
  zh?: string;
}

export interface LocalizedText {
  en: string;
  vi: string;
}
