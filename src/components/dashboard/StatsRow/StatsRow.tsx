import { BookOpen, Flame, Star } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { user } from "@/lib/mock-data";
import statStyles from "@/components/dashboard/StatCard/StatCard.module.css";
import styles from "./StatsRow.module.css";

export function StatsRow() {
  return (
    <div className={styles.row}>
      <StatCard
        icon={<Flame />}
        label="Серия"
        value={`${user.streak} дней`}
        iconVariant="orange"
      />
      <StatCard
        icon={<Star />}
        label="Опыт (XP)"
        value={String(user.xp)}
        iconVariant="yellow"
      />
      <StatCard
        icon={<span className={statStyles.levelBadge}>{user.level}</span>}
        label="Уровень"
        value={user.levelLabel}
        iconVariant="success"
      />
      <StatCard
        icon={<BookOpen />}
        label="Уроков пройдено"
        value={`${user.lessonsCompleted} из ${user.lessonsTotal}`}
        iconVariant="primary"
      />
    </div>
  );
}
