import { Button, Card, ProgressBar } from "@/components/ui";
import { currentLesson } from "@/lib/mock-data";
import styles from "./ContinueLearningCard.module.css";

export function ContinueLearningCard() {
  return (
    <Card className={styles.section}>
      <p className={styles.label}>Продолжить обучение</p>

      <div className={styles.content}>
        <div className={styles.illustration}>🧳</div>

        <div className={styles.body}>
          <p className={styles.lessonMeta}>
            Урок {currentLesson.number} из {currentLesson.total}
          </p>
          <h3 className={styles.lessonTitle}>{currentLesson.title}</h3>

          <div className={styles.progress}>
            <div className={styles.progressHeader}>
              <span className={styles.progressLabel}>Прогресс урока</span>
              <span className={styles.progressValue}>{currentLesson.progress}%</span>
            </div>
            <ProgressBar value={currentLesson.progress} />
          </div>

          <div className={styles.actions}>
            <Button>Продолжить урок</Button>
            <Button variant="secondary">Выбрать другой урок</Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
