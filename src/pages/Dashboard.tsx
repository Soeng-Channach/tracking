import type React from "react";
import { motion } from "framer-motion";
import { Flame, Quote, Target, TrendingUp } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ProgressRing } from "@/components/ProgressRing";
import { HabitCard } from "@/components/HabitCard";
import { EmptyState } from "@/components/EmptyState";
import { quotes } from "@/data/sampleData";
import { toDateKey } from "@/utils/date";
import { completionRate, longestCurrentStreak, todayProgress, weeklyChartData } from "@/utils/habitStats";
import type { CompletionHistory, CompletionNotes, Habit } from "@/types";

type DashboardProps = {
  habits: Habit[];
  history: CompletionHistory;
  notes: CompletionNotes;
  quoteIndex: number;
  onToggle: (id: string) => void;
  onEdit: (habit: Habit) => void;
  onDelete: (id: string) => void;
  onAdd: () => void;
  onSetNote: (habitId: string, dateKey: string, note: string) => void;
};

export function Dashboard({ habits, history, notes, quoteIndex, onToggle, onEdit, onDelete, onAdd, onSetNote }: DashboardProps) {
  const progress = todayProgress(habits, history);
  const weeklyRate = completionRate(habits, history);
  const streak = longestCurrentStreak(habits, history);
  const chartData = weeklyChartData(habits, history);
  const completedToday = habits.filter((habit) => history[habit.id]?.includes(toDateKey())).length;

  return (
    <div className="space-y-6">
      <section className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
        <Card className="overflow-hidden">
          <CardContent className="relative grid gap-6 p-6 sm:grid-cols-[1fr_auto] sm:items-center">
            <div className="absolute inset-0 opacity-70">
              <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
            </div>
            <div className="relative">
              <p className="text-sm font-semibold text-primary">Today</p>
              <h2 className="mt-2 text-3xl font-bold tracking-normal sm:text-4xl">Build momentum, one check-in at a time.</h2>
              <p className="mt-3 max-w-xl text-muted-foreground">
                {completedToday} of {habits.length} habits completed. Keep the list small, visible, and honest.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Metric icon={Flame} label="Best streak" value={`🔥 ${streak} days`} />
                <Metric icon={TrendingUp} label="Weekly rate" value={`${weeklyRate}%`} />
              </div>
            </div>
            <ProgressRing value={progress} size={132} stroke={12} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Quote className="h-4 w-4 text-primary" />
              Motivation
            </CardTitle>
            <CardDescription>Quiet fuel for the next checkbox.</CardDescription>
          </CardHeader>
          <CardContent>
            <blockquote className="text-xl font-semibold leading-snug">{quotes[quoteIndex % quotes.length]}</blockquote>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 xl:grid-cols-[1fr_24rem]">
        <Card>
          <CardHeader>
            <CardTitle>Today's Habits</CardTitle>
            <CardDescription>Tap a habit to mark it complete.</CardDescription>
          </CardHeader>
          <CardContent>
            {habits.length ? (
              <motion.div layout className="grid gap-3 sm:grid-cols-2">
                {habits.map((habit) => (
                  <HabitCard key={habit.id} habit={habit} history={history} notes={notes} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} onSetNote={onSetNote} />
                ))}
              </motion.div>
            ) : (
              <EmptyState onAdd={onAdd} />
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-4 w-4 text-primary" />
              Weekly Completion
            </CardTitle>
            <CardDescription>Last seven days</CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.04} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "currentColor", fontSize: 12 }} />
                <YAxis hide domain={[0, 100]} />
                <Tooltip contentStyle={{ borderRadius: 14, border: "1px solid hsl(var(--border))", background: "hsl(var(--card))", color: "hsl(var(--foreground))" }} />
                <Area type="monotone" dataKey="percentage" stroke="#8b5cf6" strokeWidth={3} fill="url(#chartFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

function Metric({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-border bg-secondary/40 px-4 py-3">
      <Icon className="h-4 w-4 text-primary" />
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-bold">{value}</p>
      </div>
    </div>
  );
}
