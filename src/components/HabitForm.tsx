import type React from "react";
import { useEffect, useState } from "react";
import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { habitColors, habitIcons } from "@/data/sampleData";
import { HabitIcon } from "@/components/HabitIcon";
import { cn } from "@/utils/cn";
import type { Habit, HabitInput } from "@/types";

type HabitFormProps = {
  habit?: Habit | null;
  onSubmit: (input: HabitInput) => void;
  onCancel: () => void;
};

const emptyHabit: HabitInput = {
  name: "",
  icon: "Sparkles",
  color: "#8b5cf6",
  frequency: "daily",
};

export function HabitForm({ habit, onSubmit, onCancel }: HabitFormProps) {
  const [form, setForm] = useState<HabitInput>(habit ?? emptyHabit);

  useEffect(() => {
    setForm(habit ?? emptyHabit);
  }, [habit]);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.name.trim()) return;
    onSubmit({ ...form, name: form.name.trim() });
  }

  return (
    <form className="space-y-5 p-5" onSubmit={submit}>
      <label className="space-y-2">
        <span className="text-sm font-medium text-muted-foreground">Habit name</span>
        <Input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Meditate for 10 minutes" autoFocus />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-medium text-muted-foreground">Frequency</span>
          <Select value={form.frequency} onChange={(event) => setForm({ ...form, frequency: event.target.value as HabitInput["frequency"] })}>
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
          </Select>
        </label>
        <label className="space-y-2">
          <span className="text-sm font-medium text-muted-foreground">Icon</span>
          <Select value={form.icon} onChange={(event) => setForm({ ...form, icon: event.target.value })}>
            {habitIcons.map((icon) => (
              <option key={icon} value={icon}>
                {icon}
              </option>
            ))}
          </Select>
        </label>
      </div>

      <div className="space-y-2">
        <span className="text-sm font-medium text-muted-foreground">Color</span>
        <div className="grid grid-cols-8 gap-2">
          {habitColors.map((color) => (
            <button
              key={color}
              type="button"
              className={cn("grid h-10 place-items-center rounded-xl border border-white/10 transition hover:scale-105", form.color === color && "ring-2 ring-white/80")}
              style={{ backgroundColor: color }}
              onClick={() => setForm({ ...form, color })}
              aria-label={`Choose ${color}`}
            >
              {form.color === color ? <Check className="h-4 w-4 text-white" /> : null}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-secondary/35 p-4">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl text-white" style={{ backgroundColor: form.color }}>
            {form.icon ? <HabitIcon name={form.icon} className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
          </div>
          <div>
            <p className="font-semibold">{form.name || "Habit preview"}</p>
            <p className="text-sm capitalize text-muted-foreground">{form.frequency}</p>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">{habit ? "Save changes" : "Create habit"}</Button>
      </div>
    </form>
  );
}
