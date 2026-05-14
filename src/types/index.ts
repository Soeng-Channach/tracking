export type Frequency = "daily" | "weekly";
export type HabitFilter = "all" | "completed" | "open";
export type Page = "dashboard" | "habits" | "statistics" | "settings";

export type Habit = {
  id: string;
  name: string;
  icon: string;
  color: string;
  frequency: Frequency;
  createdAt: string;
  reminderTime?: string; // "HH:MM" 24h
  targetDays?: number[]; // 0=Sun … 6=Sat, for weekly habits
  category?: string;
};

export type CompletionHistory = Record<string, string[]>;
export type CompletionNotes = Record<string, Record<string, string>>; // habitId → dateKey → note

export type AppSettings = {
  darkMode: boolean;
  quoteIndex: number;
  notificationsEnabled: boolean;
};

export type HabitInput = Pick<Habit, "name" | "icon" | "color" | "frequency" | "reminderTime" | "targetDays" | "category">;
