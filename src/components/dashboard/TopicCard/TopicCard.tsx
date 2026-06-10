import { Check, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import styles from "./TopicCard.module.css";

interface TopicCardProps {
  title: string;
  emoji: string;
  progress: number;
  total: number;
  status: "completed" | "active" | "in-progress" | "locked";
}

export function TopicCard({ title, emoji, progress, total, status }: TopicCardProps) {
  const isLocked = status === "locked";
  const isCompleted = status === "completed";
  const isActive = status === "active";

  return (
    <div
      className={cn(
        styles.card,
        isActive && styles.active,
        isCompleted && styles.completed,
        isLocked && styles.locked,
      )}
    >
      <div className={styles.emojiWrap}>{isLocked ? <Lock /> : emoji}</div>

      <p className={styles.title}>{title}</p>

      <div className={styles.progress}>
        {isCompleted ? (
          <div className={styles.completedProgress}>
            <Check />
            {progress}/{total}
          </div>
        ) : isLocked ? (
          <span className={styles.lockedText}>Заблокировано</span>
        ) : (
          <span className={styles.progressText}>
            {progress}/{total}
          </span>
        )}
      </div>
    </div>
  );
}
