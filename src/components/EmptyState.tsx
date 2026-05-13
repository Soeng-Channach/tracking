import { Plus, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="grid min-h-[320px] place-items-center rounded-2xl border border-dashed border-border bg-card/45 p-8 text-center">
      <div className="max-w-sm">
        <div className="mx-auto mb-5 grid h-20 w-20 place-items-center rounded-2xl bg-gradient-to-br from-violet-500/25 to-cyan-400/20">
          <Sparkles className="h-9 w-9 text-primary" />
        </div>
        <h3 className="text-lg font-semibold">Your habit system is ready</h3>
        <p className="mt-2 text-sm text-muted-foreground">Add one small repeatable action and let the dashboard make momentum visible.</p>
        <Button className="mt-5" onClick={onAdd}>
          <Plus className="h-4 w-4" />
          Add habit
        </Button>
      </div>
    </div>
  );
}
