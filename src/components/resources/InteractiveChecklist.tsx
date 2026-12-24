"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, RotateCcw } from "lucide-react";
import { PRE_CONSULTATION_CHECKLIST } from "@/data/resources";
import { MOTION_EASE } from "@/lib/animation/presets";

const STAGE_STYLES = {
  Research: "bg-sq-ice text-sq-royal",
  Documents: "bg-sq-mist text-sq-navy",
  Budget: "bg-sq-ice text-sq-cobalt",
  Consultation: "bg-sq-navy text-sq-white",
} as const;

/**
 * Interactive Pre-Consultation Student Checklist (purely client-side — no login/accounts).
 */
export function InteractiveChecklist() {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  function toggleItem(id: string) {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  const total = PRE_CONSULTATION_CHECKLIST.length;
  const done = checkedIds.length;
  const pct = Math.round((done / total) * 100);

  return (
    <div className="rounded-2xl border border-sq-ice bg-sq-white p-6 shadow-sq-card sm:p-8">
      {/* Progress Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sq-ice pb-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-sq-royal">
            Interactive Planning Tool
          </p>
          <h3 className="mt-1 text-xl font-bold text-sq-navy">
            Pre-Consultation Checklist
          </h3>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm font-bold text-sq-royal">
            {done} / {total} completed ({pct}%)
          </span>
          {done > 0 && (
            <button
              type="button"
              onClick={() => setCheckedIds([])}
              className="inline-flex items-center gap-1 rounded-lg border border-sq-ice px-2.5 py-1.5 text-xs font-semibold text-sq-navy/70 transition-colors hover:bg-sq-mist hover:text-sq-navy"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Animated Progress Bar */}
      <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-sq-ice">
        <motion.div
          initial={false}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.35, ease: MOTION_EASE.outExpo }}
          className="h-full rounded-full bg-gradient-to-r from-sq-navy via-sq-royal to-sq-cobalt"
        />
      </div>

      {/* Checklist Items */}
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {PRE_CONSULTATION_CHECKLIST.map((item) => {
          const isChecked = checkedIds.includes(item.id);
          return (
            <li key={item.id}>
              <button
                type="button"
                role="checkbox"
                aria-checked={isChecked}
                onClick={() => toggleItem(item.id)}
                className={`flex h-full w-full items-start gap-3.5 rounded-xl border p-4 text-left transition-all ${
                  isChecked
                    ? "border-sq-royal/30 bg-sq-mist"
                    : "border-sq-ice bg-sq-white hover:border-sq-royal/30 hover:bg-sq-mist/50"
                }`}
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                    isChecked
                      ? "border-sq-royal bg-sq-royal text-sq-white"
                      : "border-sq-royal/35 bg-sq-white"
                  }`}
                >
                  {isChecked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                </span>
                <div className="flex-1">
                  <span
                    className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${STAGE_STYLES[item.stage]}`}
                  >
                    {item.stage}
                  </span>
                  <p
                    className={`mt-1.5 text-sm font-bold ${
                      isChecked
                        ? "text-sq-navy/60 line-through"
                        : "text-sq-navy"
                    }`}
                  >
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-sq-navy/65">
                    {item.detail}
                  </p>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
