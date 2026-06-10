"use client";

import { useState } from "react";
import { SectionHeader } from "@/components/ui";
import { TopicCard } from "@/components/dashboard/TopicCard";
import { levels, topics } from "@/lib/mock-data";
import type { Level } from "@/types";
import { cn } from "@/lib/utils";
import styles from "./TopicsSection.module.css";

export function TopicsSection() {
  const [activeLevel, setActiveLevel] = useState<Level>("A1");

  return (
    <section className={styles.section}>
      <SectionHeader title="Темы и уровни" withMargin />

      <div className={styles.levels}>
        {levels.map((level) => (
          <button
            key={level}
            type="button"
            onClick={() => setActiveLevel(level)}
            className={cn(styles.levelBtn, activeLevel === level && styles.levelBtnActive)}
          >
            {level}
          </button>
        ))}
      </div>

      <div className={styles.topics}>
        {topics.map((topic) => (
          <TopicCard
            key={topic.id}
            title={topic.title}
            emoji={topic.emoji}
            progress={topic.progress}
            total={topic.total}
            status={topic.status}
          />
        ))}
      </div>
    </section>
  );
}
