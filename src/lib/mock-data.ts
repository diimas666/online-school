import type { Level } from "@/types";

export const user = {
  name: "Александра",
  level: "A1" as Level,
  levelLabel: "Beginner",
  streak: 12,
  gems: 230,
  xp: 1250,
  lessonsCompleted: 18,
  lessonsTotal: 50,
};

export const currentLesson = {
  number: 5,
  total: 20,
  title: "Путешествия",
  progress: 60,
};

export const levels: Level[] = ["A1", "A2", "B1", "B2", "C1"];

export const topics = [
  { id: "1", title: "Приветствие", progress: 10, total: 10, status: "completed" as const, emoji: "👋" },
  { id: "2", title: "Моя семья", progress: 8, total: 10, status: "active" as const, emoji: "👨‍👩‍👧" },
  { id: "3", title: "Еда и напитки", progress: 0, total: 10, status: "locked" as const, emoji: "🍕" },
  { id: "4", title: "Путешествия", progress: 6, total: 10, status: "in-progress" as const, emoji: "🧳" },
  { id: "5", title: "Работа", progress: 0, total: 10, status: "locked" as const, emoji: "💼" },
];

export const exercises = [
  { id: "1", title: "Новое слово", description: "Выучи 5 новых слов", icon: "book" as const },
  { id: "2", title: "Грамматика", description: "Present Simple", icon: "grammar" as const },
  { id: "3", title: "Аудирование", description: "5 минут практики", icon: "headphones" as const },
  { id: "4", title: "Перевод", description: "10 предложений", icon: "translate" as const },
];

export const achievements = [
  { id: "1", title: "Словарный запас", value: "38/50", icon: "📚" },
  { id: "2", title: "Грамматика", value: "12/20", icon: "✏️" },
  { id: "3", title: "Серия дней", value: "12 дней", icon: "🔥" },
];

export const weekDays = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

export const weeklyActivity = [
  { day: "Пн", value: 40 },
  { day: "Вт", value: 65 },
  { day: "Ср", value: 30 },
  { day: "Чт", value: 80 },
  { day: "Пт", value: 55 },
  { day: "Сб", value: 20 },
  { day: "Вс", value: 45 },
];

export const navItems = [
  { href: "/", label: "Главная", icon: "home" as const },
  { href: "/lessons", label: "Уроки", icon: "lessons" as const },
  { href: "/quests", label: "Квесты", icon: "quests" as const },
  { href: "/vocabulary", label: "Слова", icon: "words" as const },
  { href: "/grammar", label: "Грамматика", icon: "grammar" as const },
  { href: "/progress", label: "Мой прогресс", icon: "progress" as const },
  { href: "/achievements", label: "Достижения", icon: "achievements" as const },
  { href: "/profile", label: "Профиль", icon: "profile" as const },
];
