export type Level = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export interface Word {
  id: string;
  english: string;
  translation: string;
  transcription?: string;
  level: Level;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  level: Level;
  wordsCount: number;
}
