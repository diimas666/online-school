import { BookOpen, Flag, Headphones, Languages } from "lucide-react";
import { Card, SectionHeader } from "@/components/ui";
import { exercises } from "@/lib/mock-data";
import styles from "./RecommendedExercises.module.css";

const iconMap = {
  book: BookOpen,
  grammar: Flag,
  headphones: Headphones,
  translate: Languages,
};

export function RecommendedExercises() {
  return (
    <section>
      <SectionHeader title="Рекомендуемые упражнения" withMargin />

      <div className={styles.grid}>
        {exercises.map((exercise) => {
          const Icon = iconMap[exercise.icon];

          return (
            <Card key={exercise.id} compact interactive>
              <div className={styles.iconWrap}>
                <Icon />
              </div>
              <h3 className={styles.title}>{exercise.title}</h3>
              <p className={styles.description}>{exercise.description}</p>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
