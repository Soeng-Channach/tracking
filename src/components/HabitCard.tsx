import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Flame, PenLine, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HabitIcon } from "@/components/HabitIcon";
import { cn } from "@/utils/cn";
import { habitStreak, isCompletedToday } from "@/utils/habitStats";
import { toDateKey } from "@/utils/date";
import type { CompletionHistory, CompletionNotes, Habit } from "@/types";

type HabitCardProps = {
  habit: Habit;
  history: CompletionHistory;
  notes: CompletionNotes;
  onToggle: (id: string) => void;
  onEdit: (habit: Habit) => void;
  onDelete: (id: string) => void;
  onSetNote: (habitId: string, dateKey: string, note: string) => void;
};

const CATEGORY_COLORS: Record<string, string> = {
  Health: "bg-emerald-500/15 text-emerald-400",
  Learning: "bg-violet-500/15 text-violet-400",
  Mindfulness: "bg-sky-500/15 text-sky-400",
  Productivity: "bg-orange-500/15 text-orange-400",
  Social: "bg-pink-500/15 text-pink-400",
};

export function HabitCard({ habit, history, notes, onToggle, onEdit, onDelete, onSetNote }: HabitCardProps) {
  const completed = isCompletedToday(habit, history);
  const streak = habitStreak(habit, history);
  const todayKey = toDateKey();
  const savedNote = notes[habit.id]?.[todayKey] ?? "";
  const [showNote, setShowNote] = useState(false);
  const [noteText, setNoteText] = useState(savedNote);

  function handleNoteBlur() {
    onSetNote(habit.id, todayKey, noteText.trim());
  }

  function handleToggle() {
    onToggle(habit.id);
    if (!completed) setShowNote(false);
  }

  const categoryColor = habit.category ? (CATEGORY_COLORS[habit.category] ?? "bg-secondary text-muted-foreground") : null;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border bg-card/80 p-4 shadow-soft transition-all hover:-translate-y-1",
        completed ? "border-primary/35" : "border-border",
      )}
    >
      <div className="absolute inset-x-0 top-0 h-1" style={{ backgroundColor: habit.color }} />
      {completed ? (
        <motion.div
          className="absolute inset-0 bg-primary/8"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.25] }}
          transition={{ duration: 0.8 }}
        />
      ) : null}

      <div className="relative flex items-start gap-4">
        <button
          className={cn(
            "grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-white shadow-lg transition-transform hover:scale-105",
            completed && "scale-105",
          )}
          style={{ backgroundColor: habit.color }}
          onClick={handleToggle}
          aria-label={`Toggle ${habit.name}`}
        >
          {completed ? <Check className="h-6 w-6" /> : <HabitIcon name={habit.icon} className="h-6 w-6" />}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className={cn("truncate font-semibold", completed && "text-primary")}>{habit.name}</h3>
              <div className="mt-1 flex items-center gap-2">
                <p className="text-sm capitalize text-muted-foreground">{habit.frequency}</p>
                {habit.category && categoryColor ? (
                  <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", categoryColor)}>
                    {habit.category}
                  </span>
                ) : null}
              </div>
            </div>
            <div className="flex gap-1 opacity-100 sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100">
              <Button variant="ghost" size="icon" onClick={() => onEdit(habit)} aria-label="Edit habit">
                <Pencil className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" onClick={() => onDelete(habit.id)} aria-label="Delete habit">
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-muted-foreground">
              <Flame className="h-3.5 w-3.5 text-orange-400" />
              {streak} day streak
            </span>
            <div className="flex items-center gap-2">
              {completed && (
                <button
                  type="button"
                  onClick={() => setShowNote((v) => !v)}
                  className="flex items-center gap-1 rounded-full px-2 py-1 text-xs text-muted-foreground hover:bg-secondary transition"
                  aria-label="Add note"
                >
                  <PenLine className="h-3 w-3" />
                  {savedNote ? "Note" : "Add note"}
                </button>
              )}
              <span className="text-xs font-medium text-muted-foreground">{completed ? "Done today" : "Open"}</span>
            </div>
          </div>

          {completed && showNote && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-3"
            >
              <textarea
                autoFocus
                rows={2}
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                onBlur={handleNoteBlur}
                placeholder="How did it go today?"
                className="w-full resize-none rounded-xl border border-border bg-secondary/40 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </motion.div>
          )}

          {completed && !showNote && savedNote && (
            <p className="mt-2 text-xs text-muted-foreground italic line-clamp-2">"{savedNote}"</p>
          )}
        </div>
      </div>
    </motion.article>
  );
}
