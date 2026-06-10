import { Card } from "@/components/ui";
import { weeklyActivity } from "@/lib/mock-data";
import styles from "./StatisticsChart.module.css";

export function StatisticsChart() {
  const maxValue = Math.max(...weeklyActivity.map((d) => d.value));

  return (
    <Card compact>
      <h3 className={styles.title}>Статистика</h3>

      <div className={styles.chart}>
        {weeklyActivity.map((item) => {
          const height = (item.value / maxValue) * 100;

          return (
            <div key={item.day} className={styles.barWrap}>
              <div className={styles.bar} style={{ height: `${height}%` }} />
              <span className={styles.day}>{item.day}</span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
