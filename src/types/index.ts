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
};

export type CompletionHistory = Record<string, string[]>;

export type AppSettings = {
  darkMode: boolean;
  quoteIndex: number;
};

export type HabitInput = Pick<Habit, "name" | "icon" | "color" | "frequency">;
