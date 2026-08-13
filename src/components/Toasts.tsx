import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "../context/StoreContext";

export default function Toasts() {
  const { toasts } = useStore();

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex flex-col items-center gap-2 px-4">
      <AnimatePresence mode="popLayout">
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className="flex items-center gap-2.5 border border-gold/30 bg-espresso px-4 py-2.5 text-sm text-milk shadow-press"
          >
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold text-espresso">
              <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m3 8.5 3.5 3.5L13 5" />
              </svg>
            </span>
            {t.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
