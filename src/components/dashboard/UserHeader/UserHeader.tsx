import { Flame, Gem } from "lucide-react";
import { user } from "@/lib/mock-data";
import styles from "./UserHeader.module.css";

export function UserHeader() {
  return (
    <div className={styles.header}>
      <div>
        <h1 className={styles.title}>Привет, {user.name}! 👋</h1>
        <p className={styles.subtitle}>Продолжай учиться — ты на правильном пути!</p>
      </div>

      <div className={styles.right}>
        <div className={styles.stats}>
          <div className={`${styles.statBadge} ${styles.statBadgeFire}`}>
            <Flame />
            <span className={styles.statValue}>{user.streak}</span>
          </div>
          <div className={`${styles.statBadge} ${styles.statBadgeGem}`}>
            <Gem />
            <span className={styles.statValue}>{user.gems}</span>
          </div>
        </div>

        <div className={styles.profile}>
          <div className={styles.avatar}>👩</div>
          <div>
            <p className={styles.profileName}>{user.name}</p>
            <p className={styles.profileLevel}>
              {user.level} — {user.levelLabel}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
