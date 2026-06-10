import { Target } from "lucide-react";
import { Card, ProgressBar } from "@/components/ui";
import { weekDays } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import styles from "./DailyGoalWidget.module.css";

const completedDays = [0, 1];

export function DailyGoalWidget() {
  return (
    <Card compact relative className={styles.widget}>
      <div className={styles.header}>
        <Target />
        <h3 className={styles.title}>Цель на день</h3>
      </div>

      <div className={styles.progressHeader}>
        <span className={styles.progressLabel}>Прогресс</span>
        <span className={styles.progressValue}>2/3</span>
      </div>
      <ProgressBar value={66} variant="primary" />

      <div className={styles.days}>
        {weekDays.map((day, index) => (
          <div key={day} className={styles.day}>
            <div
              className={cn(
                styles.dayCircle,
                completedDays.includes(index) && styles.dayCircleDone,
              )}
            >
              {completedDays.includes(index) ? "✓" : ""}
            </div>
            <span className={styles.dayLabel}>{day}</span>
          </div>
        ))}
      </div>

      <div className={styles.mascot}>🦉</div>
    </Card>
  );
}
