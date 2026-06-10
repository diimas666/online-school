"use client";

import { Card, Button } from "@/components/ui";
import styles from "./QuizCard.module.css";

interface QuizCardProps {
  question: string;
  options: string[];
  onSelect?: (option: string) => void;
}

export function QuizCard({ question, options, onSelect }: QuizCardProps) {
  return (
    <Card>
      <h3 className={styles.question}>{question}</h3>
      <div className={styles.options}>
        {options.map((option) => (
          <Button
            key={option}
            variant="secondary"
            fullWidth
            align="start"
            onClick={() => onSelect?.(option)}
          >
            {option}
          </Button>
        ))}
      </div>
    </Card>
  );
}
