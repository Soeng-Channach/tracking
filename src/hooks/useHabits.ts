import { useEffect, useMemo, useRef, useState } from "react";
import { loadHabits, loadHistory, loadNotes, loadSettings, saveHabits, saveHistory, saveNotes, saveSettings } from "@/utils/storage";
import { toDateKey } from "@/utils/date";
import type { AppSettings, CompletionHistory, CompletionNotes, Habit, HabitInput } from "@/types";

const makeId = () => `habit-${Date.now()}-${Math.random().toString(16).slice(2)}`;

export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>(() => loadHabits());
  const [history, setHistory] = useState<CompletionHistory>(() => loadHistory());
  const [notes, setNotes] = useState<CompletionNotes>(() => loadNotes());
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());
  const [completedAllPulse, setCompletedAllPulse] = useState(false);
  const notifiedRef = useRef<Set<string>>(new Set());

  useEffect(() => saveHabits(habits), [habits]);
  useEffect(() => saveHistory(history), [history]);
  useEffect(() => saveNotes(notes), [notes]);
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

  // Reminder notification scheduler — fires when app is open
  useEffect(() => {
    if (!settings.notificationsEnabled || typeof Notification === "undefined") return;
    if (Notification.permission !== "granted") return;

    const interval = window.setInterval(() => {
      const now = new Date();
      const timeKey = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
      const today = toDateKey();

      for (const habit of habits) {
        if (!habit.reminderTime || habit.reminderTime !== timeKey) continue;
        if (history[habit.id]?.includes(today)) continue;
        const notifKey = `${habit.id}-${today}-${timeKey}`;
        if (notifiedRef.current.has(notifKey)) continue;
        notifiedRef.current.add(notifKey);
        new Notification("Momentum", {
          body: `Time for: ${habit.name}`,
          icon: "/icons/icon.svg",
          tag: notifKey,
        });
      }
    }, 30_000);

    return () => window.clearInterval(interval);
  }, [habits, history, settings.notificationsEnabled]);

  function addHabit(input: HabitInput) {
    const habit: Habit = { ...input, id: makeId(), createdAt: todayKey };
    setHabits((current) => [habit, ...current]);
    setHistory((current) => ({ ...current, [habit.id]: [] }));
  }

  function updateHabit(id: string, input: HabitInput) {
    setHabits((current) => current.map((habit) => (habit.id === id ? { ...habit, ...input } : habit)));
  }

  function setReminderForAll(time: string) {
    setHabits((current) => current.map((habit) => ({ ...habit, reminderTime: time || undefined })));
  }

  function deleteHabit(id: string) {
    setHabits((current) => current.filter((habit) => habit.id !== id));
    setHistory((current) => {
      const next = { ...current };
      delete next[id];
      return next;
    });
    setNotes((current) => {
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

  function setNote(habitId: string, dateKey: string, note: string) {
    setNotes((current) => ({
      ...current,
      [habitId]: { ...(current[habitId] ?? {}), [dateKey]: note },
    }));
  }

  function toggleDarkMode() {
    setSettings((current) => ({ ...current, darkMode: !current.darkMode }));
  }

  function toggleNotifications() {
    setSettings((current) => ({ ...current, notificationsEnabled: !current.notificationsEnabled }));
  }

  function resetDemoData() {
    window.localStorage.clear();
    setHabits(loadHabits());
    setHistory(loadHistory());
    setNotes(loadNotes());
    setSettings(loadSettings());
  }

  return {
    habits,
    history,
    notes,
    settings,
    completedAllPulse,
    addHabit,
    updateHabit,
    deleteHabit,
    toggleHabit,
    setNote,
    setReminderForAll,
    toggleDarkMode,
    toggleNotifications,
    resetDemoData,
  };
}
