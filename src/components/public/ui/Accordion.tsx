"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

export function Accordion({
  items,
}: {
  items: Array<{ title: string; content: string }>;
}) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="divide-y divide-[var(--color-neutral-200)] rounded-[24px] border border-[var(--color-neutral-200)] bg-white">
      {items.map((item, index) => {
        const isOpen = index === openIndex;

        return (
          <div key={`${item.title}-${index}`} className="px-5 py-4">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <span className="font-display text-lg font-semibold text-[var(--color-neutral-950)]">
                {item.title}
              </span>
              <Plus
                className={cn(
                  "h-5 w-5 shrink-0 text-[var(--color-primary-600)] transition-transform duration-300",
                  isOpen && "rotate-45",
                )}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pt-4 text-sm leading-7 text-[var(--color-neutral-600)]">
                    {item.content}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
