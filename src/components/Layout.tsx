import type React from "react";
import { BarChart3, CheckCircle2, Home, Menu, Moon, Plus, Settings, X } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils/cn";
import type { Page } from "@/types";

const navItems: Array<{ page: Page; label: string; icon: React.ElementType }> = [
  { page: "dashboard", label: "Dashboard", icon: Home },
  { page: "habits", label: "Habits", icon: CheckCircle2 },
  { page: "statistics", label: "Statistics", icon: BarChart3 },
  { page: "settings", label: "Settings", icon: Settings },
];

type LayoutProps = {
  page: Page;
  onPageChange: (page: Page) => void;
  onAddHabit: () => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
  children: React.ReactNode;
};

export function Layout({ page, onPageChange, onAddHabit, mobileOpen, setMobileOpen, children }: LayoutProps) {
  const Sidebar = (
    <aside className="flex h-full w-72 flex-col border-r border-border bg-background/86 p-4 backdrop-blur-xl">
      <div className="flex items-center justify-between px-2 py-3">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-400 text-white shadow-lg shadow-primary/25">
            <Moon className="h-5 w-5" />
          </div>
          <div>
            <p className="font-bold">Momentum</p>
            <p className="text-xs text-muted-foreground">Habit tracker</p>
          </div>
        </div>
        <Button className="lg:hidden" variant="ghost" size="icon" onClick={() => setMobileOpen(false)} aria-label="Close navigation">
          <X className="h-4 w-4" />
        </Button>
      </div>

      <nav className="mt-6 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = page === item.page;
          return (
            <button
              key={item.page}
              className={cn(
                "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition hover:bg-secondary hover:text-foreground",
                active && "bg-secondary text-foreground",
              )}
              onClick={() => {
                onPageChange(item.page);
                setMobileOpen(false);
              }}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto rounded-2xl border border-border bg-secondary/40 p-4">
        <p className="text-sm font-semibold">Today is enough</p>
        <p className="mt-1 text-xs text-muted-foreground">Track the small promises that compound.</p>
        <Button className="mt-4 w-full" size="sm" onClick={onAddHabit}>
          <Plus className="h-4 w-4" />
          New habit
        </Button>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[18rem_1fr]">
      <div className="fixed inset-y-0 left-0 z-40 hidden lg:block">{Sidebar}</div>
      {mobileOpen ? (
        <motion.div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <motion.div initial={{ x: -320 }} animate={{ x: 0 }} transition={{ type: "spring", stiffness: 320, damping: 30 }} className="h-full">
            {Sidebar}
          </motion.div>
        </motion.div>
      ) : null}

      <main className="lg:col-start-2">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/75 px-4 backdrop-blur-xl sm:px-6">
          <div className="flex items-center gap-3">
            <Button className="lg:hidden" variant="ghost" size="icon" onClick={() => setMobileOpen(true)} aria-label="Open navigation">
              <Menu className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-lg font-bold capitalize sm:text-xl">{page}</h1>
              <p className="hidden text-sm text-muted-foreground sm:block">A calm cockpit for daily consistency.</p>
            </div>
          </div>
          <Button onClick={onAddHabit}>
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Add habit</span>
          </Button>
        </header>

        <div className="mx-auto max-w-7xl p-4 sm:p-6">{children}</div>
      </main>
    </div>
  );
}
