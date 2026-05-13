import { useEffect, useMemo, useState } from "react";
import { loadHabits, loadHistory, loadSettings, saveHabits, saveHistory, saveSettings } from "@/utils/storage";
import { toDateKey } from "@/utils/date";
import type { AppSettings, CompletionHistory, Habit, HabitInput } from "@/types";

const makeId = () => `habit-${Date.now()}-${Math.random().toString(16).slice(2)}`;

export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>(() => loadHabits());
  const [history, setHistory] = useState<CompletionHistory>(() => loadHistory());
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());
  const [completedAllPulse, setCompletedAllPulse] = useState(false);

  useEffect(() => saveHabits(habits), [habits]);
  useEffect(() => saveHistory(history), [history]);
  useEffect(() => saveSettings(settings), [settings]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", settings.darkMode);
  }, [settings.darkMode]);

  const todayKey = toDateKey();

  const completedTodayCount = useMemo(
    () => habits.filter((habit) => history[habit.id]?.includes(todayKey)).length,
    [habits, history, todayKey],
  );

  useEffect(() => {
    if (habits.length > 0 && completedTodayCount === habits.length) {
      setCompletedAllPulse(true);
      const timeout = window.setTimeout(() => setCompletedAllPulse(false), 1800);
      return () => window.clearTimeout(timeout);
    }
  }, [completedTodayCount, habits.length]);

  function addHabit(input: HabitInput) {
    const habit: Habit = {
      ...input,
      id: makeId(),
      createdAt: todayKey,
    };
    setHabits((current) => [habit, ...current]);
    setHistory((current) => ({ ...current, [habit.id]: [] }));
  }

  function updateHabit(id: string, input: HabitInput) {
    setHabits((current) => current.map((habit) => (habit.id === id ? { ...habit, ...input } : habit)));
  }

  function deleteHabit(id: string) {
    setHabits((current) => current.filter((habit) => habit.id !== id));
    setHistory((current) => {
      const next = { ...current };
      delete next[id];
      return next;
    });
  }

  function toggleHabit(id: string, dateKey = todayKey) {
    setHistory((current) => {
      const dates = new Set(current[id] ?? []);
      if (dates.has(dateKey)) {
        dates.delete(dateKey);
      } else {
        dates.add(dateKey);
      }
      return { ...current, [id]: Array.from(dates).sort() };
    });
  }

  function toggleDarkMode() {
    setSettings((current) => ({ ...current, darkMode: !current.darkMode }));
  }

  function resetDemoData() {
    window.localStorage.clear();
    setHabits(loadHabits());
    setHistory(loadHistory());
    setSettings(loadSettings());
  }

  return {
    habits,
    history,
    settings,
    completedAllPulse,
    addHabit,
    updateHabit,
    deleteHabit,
    toggleHabit,
    toggleDarkMode,
    resetDemoData,
  };
}
