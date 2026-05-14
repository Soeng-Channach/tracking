import { addDays, toDateKey } from "@/utils/date";
import type { AppSettings, CompletionHistory, Habit } from "@/types";

export const habitColors = [
  "#8b5cf6",
  "#22c55e",
  "#f97316",
  "#06b6d4",
  "#f43f5e",
  "#eab308",
  "#14b8a6",
  "#a855f7",
];

export const habitIcons = ["Sparkles", "BookOpen", "Dumbbell", "Footprints", "Droplets", "Moon", "Brain", "Coffee", "PenLine"];

export const habitCategories = ["Health", "Learning", "Mindfulness", "Productivity", "Social"];

export const quotes = [
  "Small rituals become the architecture of a larger life.",
  "Consistency is quiet, then suddenly visible.",
  "Win the day in inches. Let the streak take care of itself.",
  "A checked box is a tiny vote for who you are becoming.",
];

const today = new Date();

export const sampleHabits: Habit[] = [
  {
    id: "habit-read",
    name: "Read 20 minutes",
    icon: "BookOpen",
    color: "#8b5cf6",
    frequency: "daily",
    createdAt: toDateKey(addDays(today, -18)),
    category: "Learning",
  },
  {
    id: "habit-workout",
    name: "Strength training",
    icon: "Dumbbell",
    color: "#22c55e",
    frequency: "weekly",
    createdAt: toDateKey(addDays(today, -24)),
    targetDays: [1, 3, 5],
    category: "Health",
  },
  {
    id: "habit-water",
    name: "Drink water",
    icon: "Droplets",
    color: "#06b6d4",
    frequency: "daily",
    createdAt: toDateKey(addDays(today, -30)),
    category: "Health",
  },
  {
    id: "habit-journal",
    name: "Evening journal",
    icon: "PenLine",
    color: "#f97316",
    frequency: "daily",
    createdAt: toDateKey(addDays(today, -12)),
    category: "Mindfulness",
  },
  {
    id: "habit-running",
    name: "Running",
    icon: "Footprints",
    color: "#f43f5e",
    frequency: "daily",
    createdAt: toDateKey(today),
    category: "Health",
  },
  {
    id: "habit-topik-grammar",
    name: "TOPIK Grammar",
    icon: "BookOpen",
    color: "#a855f7",
    frequency: "daily",
    createdAt: toDateKey(today),
    category: "Learning",
  },
  {
    id: "habit-topik-vocabulary",
    name: "TOPIK Vocabulary",
    icon: "Brain",
    color: "#14b8a6",
    frequency: "daily",
    createdAt: toDateKey(today),
    category: "Learning",
  },
];

export const sampleHistory: CompletionHistory = sampleHabits.reduce((history, habit, habitIndex) => {
  history[habit.id] = [];
  for (let i = 24; i >= 1; i -= 1) {
    const shouldComplete = habit.frequency === "weekly" ? i % 4 === habitIndex % 4 : (i + habitIndex) % 5 !== 0;
    if (shouldComplete) {
      history[habit.id].push(toDateKey(addDays(today, -i)));
    }
  }
  if (habit.id !== "habit-workout") {
    history[habit.id].push(toDateKey(today));
  }
  return history;
}, {} as CompletionHistory);

export const defaultSettings: AppSettings = {
  darkMode: true,
  quoteIndex: 0,
  notificationsEnabled: false,
};
