import { addDays, lastNDays, toDateKey, weekdayLabel } from "@/utils/date";
import type { CompletionHistory, Habit } from "@/types";

export function isCompletedToday(habit: Habit, history: CompletionHistory, todayKey = toDateKey()) {
  return Boolean(history[habit.id]?.includes(todayKey));
}

export function completionRate(habits: Habit[], history: CompletionHistory, days = 7) {
  if (habits.length === 0) return 0;
  const dates = lastNDays(days).map((date) => toDateKey(date));
  const possible = habits.length * dates.length;
  const completed = habits.reduce(
    (total, habit) => total + dates.filter((date) => history[habit.id]?.includes(date)).length,
    0,
  );
  return Math.round((completed / possible) * 100);
}

export function todayProgress(habits: Habit[], history: CompletionHistory) {
  if (habits.length === 0) return 0;
  const completed = habits.filter((habit) => isCompletedToday(habit, history)).length;
  return Math.round((completed / habits.length) * 100);
}

export function habitStreak(habit: Habit, history: CompletionHistory, startDate = new Date()) {
  const dates = new Set(history[habit.id] ?? []);
  let streak = 0;
  let cursor = startDate;
  while (dates.has(toDateKey(cursor))) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

export function longestCurrentStreak(habits: Habit[], history: CompletionHistory) {
  return habits.reduce((max, habit) => Math.max(max, habitStreak(habit, history)), 0);
}

export function weeklyChartData(habits: Habit[], history: CompletionHistory) {
  return lastNDays(7).map((date) => {
    const key = toDateKey(date);
    const completed = habits.filter((habit) => history[habit.id]?.includes(key)).length;
    return {
      day: weekdayLabel(date),
      completed,
      total: habits.length,
      percentage: habits.length ? Math.round((completed / habits.length) * 100) : 0,
    };
  });
}

export function heatmapData(habits: Habit[], history: CompletionHistory) {
  return lastNDays(35).map((date) => {
    const key = toDateKey(date);
    const completed = habits.filter((habit) => history[habit.id]?.includes(key)).length;
    return {
      date: key,
      count: completed,
      level: habits.length ? Math.ceil((completed / habits.length) * 4) : 0,
    };
  });
}

export function mostConsistentHabit(habits: Habit[], history: CompletionHistory) {
  return habits
    .map((habit) => ({
      habit,
      streak: habitStreak(habit, history),
      total: history[habit.id]?.length ?? 0,
    }))
    .sort((a, b) => b.streak - a.streak || b.total - a.total)[0];
}
