import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { EmptyState } from "@/components/EmptyState";
import { HabitCard } from "@/components/HabitCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { habitCategories } from "@/data/sampleData";
import { isCompletedToday } from "@/utils/habitStats";
import type { CompletionHistory, CompletionNotes, Habit, HabitFilter } from "@/types";

type HabitsProps = {
  habits: Habit[];
  history: CompletionHistory;
  notes: CompletionNotes;
  onToggle: (id: string) => void;
  onEdit: (habit: Habit) => void;
  onDelete: (id: string) => void;
  onAdd: () => void;
  onSetNote: (habitId: string, dateKey: string, note: string) => void;
};

export function Habits({ habits, history, notes, onToggle, onEdit, onDelete, onAdd, onSetNote }: HabitsProps) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<HabitFilter>("all");
  const [category, setCategory] = useState("");

  const filteredHabits = useMemo(() => {
    return habits.filter((habit) => {
      const matchesSearch = habit.name.toLowerCase().includes(search.toLowerCase());
      const completed = isCompletedToday(habit, history);
      const matchesFilter = filter === "all" || (filter === "completed" ? completed : !completed);
      const matchesCategory = !category || habit.category === category;
      return matchesSearch && matchesFilter && matchesCategory;
    });
  }, [filter, habits, history, search, category]);

  return (
    <div className="space-y-5">
      <Card>
        <CardContent className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search habits" />
          </div>
          <div className="flex flex-wrap gap-2 items-center">
            <Select value={category} onChange={(e) => setCategory(e.target.value)} className="w-36 text-sm">
              <option value="">All categories</option>
              {habitCategories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </Select>
            <div className="grid grid-cols-3 rounded-xl bg-secondary p-1">
              {(["all", "completed", "open"] as HabitFilter[]).map((item) => (
                <Button key={item} variant={filter === item ? "default" : "ghost"} size="sm" onClick={() => setFilter(item)} className="capitalize">
                  {item}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {habits.length === 0 ? (
        <EmptyState onAdd={onAdd} />
      ) : (
        <motion.div layout className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence>
            {filteredHabits.map((habit) => (
              <HabitCard key={habit.id} habit={habit} history={history} notes={notes} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} onSetNote={onSetNote} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {habits.length > 0 && filteredHabits.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">No habits match this view.</div>
      ) : null}
    </div>
  );
}
