"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";

import AnimatedContent from "@/components/AnimatedContent";
import { ServiceSectionHeading } from "@/components/public/sections/service/ServiceMotion";

export function ServiceFaq({
  faqs,
}: {
  faqs: Array<{ question: string; answer: string }>;
}) {
  const [openItem, setOpenItem] = useState<string | null>(faqs[0]?.question ?? null);

  return (
    <section className="bg-[var(--color-neutral-950)] shadow-[0_20px_40px_rgba(0,0,0,0.3)]">
      <div className="container-shell py-20 md:py-28">
        <ServiceSectionHeading
          label="FAQ"
          title="Frequently Asked Questions"
          description="Practical answers, straight from the delivery side."
          dark
        />

        <div className="mt-12 overflow-hidden rounded-[28px] border border-[var(--color-neutral-800)] bg-[var(--color-neutral-900)]">
          {faqs.map((faq, index) => {
            const isOpen = openItem === faq.question;
            const [firstSentence, ...rest] = splitAnswer(faq.answer);

            return (
              <AnimatedContent
                key={faq.question}
                distance={14}
                duration={0.45}
                threshold={0.15}
                delay={index * 0.04}
              >
                <div className="border-b border-[var(--color-neutral-800)] last:border-0">
                  <button
                    type="button"
                    className="group flex w-full items-center justify-between gap-5 px-8 py-5 text-left transition-colors hover:bg-[rgba(30,41,59,0.45)]"
                    onClick={() => setOpenItem(isOpen ? null : faq.question)}
                  >
                    <div className="flex items-start">
                      <span className="mr-4 shrink-0 font-mono text-xs text-[var(--color-neutral-700)]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-left text-base font-semibold font-display text-white md:text-lg">
                        {faq.question}
                      </h3>
                    </div>
                    <span
                      className={`ml-4 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                        isOpen
                          ? "bg-[rgba(26,68,245,0.28)] text-[var(--color-primary-400)]"
                          : "bg-[var(--color-neutral-800)] text-[var(--color-neutral-500)]"
                      }`}
                    >
                      <Plus className={isOpen ? "h-4 w-4 rotate-45 transition-transform duration-200" : "h-4 w-4 transition-transform duration-200"} />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="ml-12 border-l-2 border-[var(--color-accent-500)] px-4 pb-6">
                          <p className="text-sm font-medium text-[var(--color-neutral-200)]">
                            {firstSentence}
                          </p>
                          {rest.length > 0 ? (
                            <p className="mt-2 text-sm font-body font-normal leading-[1.6] text-[var(--color-neutral-500)]">
                              {rest.join(" ")}
                            </p>
                          ) : null}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </AnimatedContent>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function splitAnswer(answer: string) {
  const sentences = answer
    .split(/(?<=[.?!])\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);

  return sentences.length > 0 ? sentences : [answer];
}
