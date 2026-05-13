import type React from "react";
import { Award, BarChart3, CheckCircle2, Flame } from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ProgressRing } from "@/components/ProgressRing";
import { HabitIcon } from "@/components/HabitIcon";
import { cn } from "@/utils/cn";
import { completionRate, heatmapData, longestCurrentStreak, mostConsistentHabit, weeklyChartData } from "@/utils/habitStats";
import type { CompletionHistory, Habit } from "@/types";

type StatisticsProps = {
  habits: Habit[];
  history: CompletionHistory;
};

export function Statistics({ habits, history }: StatisticsProps) {
  const weeklyRate = completionRate(habits, history);
  const streak = longestCurrentStreak(habits, history);
  const consistent = mostConsistentHabit(habits, history);
  const chartData = weeklyChartData(habits, history);
  const heatmap = heatmapData(habits, history);

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-sm text-muted-foreground">Completion</p>
              <p className="mt-1 text-3xl font-bold">{weeklyRate}%</p>
            </div>
            <ProgressRing value={weeklyRate} size={82} stroke={8} />
          </CardContent>
        </Card>
        <StatCard icon={Flame} label="Current streak" value={`🔥 ${streak} days`} />
        <StatCard icon={CheckCircle2} label="Total habits" value={String(habits.length)} />
      </section>

      <section className="grid gap-4 xl:grid-cols-[1fr_24rem]">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-primary" />
              Weekly Performance
            </CardTitle>
            <CardDescription>Completed habits by day</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "currentColor", fontSize: 12 }} />
                <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: "currentColor", fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 14, border: "1px solid hsl(var(--border))", background: "hsl(var(--card))", color: "hsl(var(--foreground))" }} />
                <Bar dataKey="completed" radius={[10, 10, 4, 4]} fill="#8b5cf6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-4 w-4 text-primary" />
              Most Consistent
            </CardTitle>
            <CardDescription>Ranked by current streak</CardDescription>
          </CardHeader>
          <CardContent>
            {consistent ? (
              <div className="rounded-2xl border border-border bg-secondary/35 p-4">
                <div className="flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl text-white" style={{ backgroundColor: consistent.habit.color }}>
                    <HabitIcon name={consistent.habit.icon} className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold">{consistent.habit.name}</p>
                    <p className="text-sm text-muted-foreground">🔥 {consistent.streak} Day Streak</p>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">Add habits to unlock consistency insights.</p>
            )}
          </CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Habit Heatmap</CardTitle>
          <CardDescription>Last 35 days of completion density</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-2">
            {heatmap.map((day) => (
              <div
                key={day.date}
                title={`${day.date}: ${day.count} completed`}
                className={cn("aspect-square rounded-lg border border-border transition hover:scale-105", heatClass(day.level))}
              />
            ))}
          </div>
          <div className="mt-4 flex items-center justify-end gap-2 text-xs text-muted-foreground">
            <span>Less</span>
            {[0, 1, 2, 3, 4].map((level) => (
              <span key={level} className={cn("h-3 w-3 rounded-sm border border-border", heatClass(level))} />
            ))}
            <span>More</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function StatCard({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-5">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-primary">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="mt-1 text-2xl font-bold">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function heatClass(level: number) {
  return ["bg-secondary/40", "bg-cyan-500/25", "bg-cyan-500/45", "bg-violet-500/60", "bg-violet-400"][level] ?? "bg-secondary/40";
}
