"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { STUDENT_FAQS } from "@/data/resources";
import { MOTION_EASE } from "@/lib/animation/presets";

/**
 * Accessible animated FAQ accordion for Student Resources (Phase 3).
 */
export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(STUDENT_FAQS[0]?.id ?? null);

  return (
    <div className="divide-y divide-sq-ice overflow-hidden rounded-2xl border border-sq-ice bg-sq-white shadow-sq-card">
      {STUDENT_FAQS.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div key={faq.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-sq-mist"
            >
              <span className="text-sm font-bold text-sq-navy sm:text-base">
                {faq.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-sq-royal transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: MOTION_EASE.outExpo }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-sq-ice/60 bg-sq-mist/60 px-6 py-4 text-sm leading-relaxed text-sq-navy/75">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
