import { Card } from "@/components/ui";
import type { Word } from "@/types";
import styles from "./WordCard.module.css";

interface WordCardProps {
  word: Word;
  showTranslation?: boolean;
}

export function WordCard({ word, showTranslation = false }: WordCardProps) {
  return (
    <Card center>
      <p className={styles.english}>{word.english}</p>
      {word.transcription && (
        <p className={styles.transcription}>{word.transcription}</p>
      )}
      {showTranslation && (
        <p className={styles.translation}>{word.translation}</p>
      )}
      <span className={styles.level}>{word.level}</span>
    </Card>
  );
}
