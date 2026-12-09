"use client";

import { SettlementGradeCompare } from "@/components/dashboard/SettlementGradeCompare";
import type { DailyDietSettlement } from "@/lib/types";

interface DietGradeHistoryProps {
  settlements: DailyDietSettlement[];
  browseDateKey: string;
  onBrowseDateChange: (dateKey: string) => void;
  onSelect: (s: DailyDietSettlement) => void;
  onDelete?: (s: DailyDietSettlement) => void | Promise<void>;
  onRequestSettle?: (dateKey: string) => void | Promise<void>;
  settlePending?: boolean;
}

export function DietGradeHistory({
  settlements,
  browseDateKey,
  onBrowseDateChange,
  onSelect,
  onDelete,
  onRequestSettle,
  settlePending,
}: DietGradeHistoryProps) {
  return (
    <SettlementGradeCompare
      settlements={settlements}
      browseDateKey={browseDateKey}
      onBrowseDateChange={onBrowseDateChange}
      onSelect={onSelect}
      onDelete={onDelete}
      onRequestSettle={onRequestSettle}
      settlePending={settlePending}
      renderSubtitle={(s) => (
        <>
          {s.mealCount} 餐 · {s.totals.calories} kcal · 水 {s.waterMl}ml
        </>
      )}
      renderDetail={(s) => {
        const meals = s.meals ?? [];
        if (meals.length === 0) {
          return (
            <p className="text-xs text-text-muted">這天沒有餐點明細可顯示</p>
          );
        }
        return (
          <ul className="space-y-2">
            {meals.map((m, i) => (
              <li
                key={`${m.foodName}-${i}`}
                className="rounded-lg border border-border/60 bg-bg-app px-2.5 py-2"
              >
                <p className="text-xs font-semibold text-accent-light">
                  {m.foodName}
                </p>
                <p className="mt-0.5 text-[11px] tabular-nums text-text-muted">
                  {m.calories} kcal · P{m.proteinG} · C{m.carbsG} · F{m.fatG}
                </p>
              </li>
            ))}
            <li className="rounded-lg border border-dashed border-border/60 px-2.5 py-2 text-[11px] text-text-muted">
              飲水 {s.waterMl} / {s.waterGoalMl} ml
            </li>
          </ul>
        );
      }}
    />
  );
}
