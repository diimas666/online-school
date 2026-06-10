import Link from "next/link";
import { Card } from "@/components/ui";
import type { Lesson } from "@/types";
import styles from "./LessonCard.module.css";

interface LessonCardProps {
  lesson: Lesson;
}

export function LessonCard({ lesson }: LessonCardProps) {
  return (
    <Link href={`/lessons/${lesson.id}`} className={styles.link}>
      <Card interactive>
        <div className={styles.header}>
          <div>
            <h3 className={styles.title}>{lesson.title}</h3>
            <p className={styles.description}>{lesson.description}</p>
          </div>
          <span className={styles.badge}>{lesson.level}</span>
        </div>
        <p className={styles.wordsCount}>{lesson.wordsCount} слов</p>
      </Card>
    </Link>
  );
}
