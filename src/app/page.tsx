import {
  ContinueLearningCard,
  DailyGoalWidget,
  RecommendedExercises,
  StatisticsChart,
  StatsRow,
  TopAchievements,
  TopicsSection,
  UserHeader,
} from "@/components/dashboard";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <UserHeader />
        <StatsRow />
        <ContinueLearningCard />
        <TopicsSection />
        <RecommendedExercises />
      </main>

      <aside className={styles.aside}>
        <DailyGoalWidget />
        <TopAchievements />
        <StatisticsChart />
      </aside>
    </div>
  );
}
