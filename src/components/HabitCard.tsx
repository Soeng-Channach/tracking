import { motion } from "framer-motion";
import { Check, Flame, MoreVertical, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HabitIcon } from "@/components/HabitIcon";
import { cn } from "@/utils/cn";
import { habitStreak, isCompletedToday } from "@/utils/habitStats";
import type { CompletionHistory, Habit } from "@/types";

type HabitCardProps = {
  habit: Habit;
  history: CompletionHistory;
  onToggle: (id: string) => void;
  onEdit: (habit: Habit) => void;
  onDelete: (id: string) => void;
};

export function HabitCard({ habit, history, onToggle, onEdit, onDelete }: HabitCardProps) {
  const completed = isCompletedToday(habit, history);
  const streak = habitStreak(habit, history);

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
          onClick={() => onToggle(habit.id)}
          aria-label={`Toggle ${habit.name}`}
        >
          {completed ? <Check className="h-6 w-6" /> : <HabitIcon name={habit.icon} className="h-6 w-6" />}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className={cn("truncate font-semibold", completed && "text-primary")}>{habit.name}</h3>
              <p className="mt-1 text-sm capitalize text-muted-foreground">{habit.frequency}</p>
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
              {streak} Day Streak
            </span>
            <span className="text-xs font-medium text-muted-foreground">{completed ? "Done today" : "Open"}</span>
          </div>
        </div>
      </div>
      <MoreVertical className="absolute right-3 top-3 hidden h-4 w-4 text-muted-foreground/40 sm:block" />
    </motion.article>
  );
}
