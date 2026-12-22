import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";

export default function FaqAccordion({ items, testid = "faq-accordion" }) {
  const [open, setOpen] = useState(0);
  return (
    <div
      data-testid={testid}
      className="divide-y divide-forest/10 rounded-3xl border border-forest/10 bg-white shadow-[0_2px_20px_rgba(10,43,42,0.05)]"
    >
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i} data-testid="faq-item">
            <button
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-cream/60 sm:px-8"
              aria-expanded={isOpen}
            >
              <span className="text-sm font-extrabold text-ink sm:text-base">{item.q}</span>
              <motion.span
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.25 }}
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${isOpen ? "bg-mint text-forest" : "bg-cream text-forest"}`}
              >
                <Plus size={16} />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-6 text-sm leading-relaxed text-sage sm:px-8">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
