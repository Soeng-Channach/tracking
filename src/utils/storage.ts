import { defaultSettings, sampleHabits, sampleHistory } from "@/data/sampleData";
import type { AppSettings, CompletionHistory, CompletionNotes, Habit } from "@/types";

const HABITS_KEY = "momentum.habits";
const HISTORY_KEY = "momentum.completionHistory";
const SETTINGS_KEY = "momentum.settings";
const NOTES_KEY = "momentum.notes";

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  const value = window.localStorage.getItem(key);
  if (!value) return fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function loadHabits() {
  const stored = read<Habit[] | null>(HABITS_KEY, null);
  if (!stored) return sampleHabits;
  const storedIds = new Set(stored.map((h) => h.id));
  const missing = sampleHabits.filter((h) => !storedIds.has(h.id));
  return missing.length > 0 ? [...stored, ...missing] : stored;
}

export function saveHabits(habits: Habit[]) {
  write(HABITS_KEY, habits);
}

export function loadHistory() {
  return read<CompletionHistory>(HISTORY_KEY, sampleHistory);
}

export function saveHistory(history: CompletionHistory) {
  write(HISTORY_KEY, history);
}

export function loadSettings(): AppSettings {
  const stored = read<Partial<AppSettings> | null>(SETTINGS_KEY, null);
  return { ...defaultSettings, ...(stored ?? {}) };
}

export function saveSettings(settings: AppSettings) {
  write(SETTINGS_KEY, settings);
}

export function loadNotes() {
  return read<CompletionNotes>(NOTES_KEY, {});
}

export function saveNotes(notes: CompletionNotes) {
  write(NOTES_KEY, notes);
}
