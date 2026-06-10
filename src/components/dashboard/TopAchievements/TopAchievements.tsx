import { Card } from "@/components/ui";
import { achievements } from "@/lib/mock-data";
import styles from "./TopAchievements.module.css";

export function TopAchievements() {
  return (
    <Card compact className={styles.widget}>
      <h3 className={styles.title}>Топ достижений</h3>

      <div className={styles.list}>
        {achievements.map((achievement) => (
          <div key={achievement.id} className={styles.item}>
            <div className={styles.icon}>{achievement.icon}</div>
            <p className={styles.itemTitle}>{achievement.title}</p>
            <span className={styles.value}>{achievement.value}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
