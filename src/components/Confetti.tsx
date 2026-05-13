import { AnimatePresence, motion } from "framer-motion";

const colors = ["#8b5cf6", "#06b6d4", "#22c55e", "#f97316", "#f43f5e", "#eab308"];

export function Confetti({ active }: { active: boolean }) {
  return (
    <AnimatePresence>
      {active ? (
        <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
          {Array.from({ length: 42 }).map((_, index) => (
            <motion.span
              key={index}
              className="absolute h-2.5 w-1.5 rounded-full"
              style={{ left: `${(index * 37) % 100}%`, top: "-4%", backgroundColor: colors[index % colors.length] }}
              initial={{ y: 0, rotate: 0, opacity: 1 }}
              animate={{ y: "105vh", rotate: 360 + index * 9, opacity: [1, 1, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.55 + (index % 5) * 0.12, ease: "easeOut" }}
            />
          ))}
        </div>
      ) : null}
    </AnimatePresence>
  );
}
