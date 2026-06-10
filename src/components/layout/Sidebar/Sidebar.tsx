"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BookOpen,
  Crown,
  Flag,
  Headphones,
  Home,
  LogOut,
  Settings,
  Sparkles,
  Target,
  Trophy,
  User,
} from "lucide-react";
import { Button, Card } from "@/components/ui";
import { cn } from "@/lib/utils";
import { navItems } from "@/lib/mock-data";
import styles from "./Sidebar.module.css";

const iconMap = {
  home: Home,
  lessons: BookOpen,
  quests: Target,
  words: Sparkles,
  grammar: Flag,
  progress: Headphones,
  achievements: Trophy,
  profile: User,
};

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <aside className={styles.sidebar}>
      <Link href="/" className={styles.logo}>
        <div className={styles.logoIcon}>🦉</div>
        <span className={styles.logoText}>LinguaPlay</span>
      </Link>

      <nav className={styles.nav}>
        {navItems.map((item) => {
          const Icon = iconMap[item.icon];
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(styles.navLink, isActive && styles.navLinkActive)}
            >
              <Icon />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className={styles.bottom}>
        <Link href="/settings" className={styles.bottomLink}>
          <Settings />
          Настройки
        </Link>
        <button type="button" className={styles.bottomLink}>
          <LogOut />
          Выйти
        </button>
      </div>

      <Card tight className={styles.premium} onClick={() => router.push("/premium")}>
        <div className={styles.premiumInner}>
          <div className={styles.premiumHeader}>
            <div className={styles.premiumIcon}>
              <Crown />
            </div>
            <div className={styles.premiumTitleContainer}>
              <p className={styles.premiumTitle}>Премиум доступ</p>
              <p className={styles.premiumDesc}>Безлимитные уроки и без рекламы</p>
            </div>
          </div>
          <Button size="sm" fullWidth>
            Узнать больше
          </Button>
        </div>
      </Card>
    </aside>
  );
}
