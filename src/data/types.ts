export interface BlankConfig {
  options: string[];
}

export interface WordItem {
  en: string;
  pt: string;
}

export interface LyricLine {
  en: string;
  pt: string;
}

export interface VocabItem {
  en: string;
  pt: string;
}

export interface Topic {
  en: string;
  pt: string;
  questions: string[];
  vocab: VocabItem[];
}

export interface Song {
  song: string;
  stanzas: string[][];
  fullLyrics: LyricLine[];
  blanks: Record<string, BlankConfig>;
  words: WordItem[];
  topics: Topic[];
}
