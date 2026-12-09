"use client";

import { SettlementGradeCompare } from "@/components/dashboard/SettlementGradeCompare";
import { formatDurationShort, isSameDateKey } from "@/lib/datetime";
import type { DailyWorkoutSettlement, WorkoutLog } from "@/lib/types";
import { formatSettlementSetLines } from "@/lib/workout-volume";

interface WorkoutGradeHistoryProps {
  settlements: DailyWorkoutSettlement[];
  workouts: WorkoutLog[];
  browseDateKey: string;
  onBrowseDateChange: (dateKey: string) => void;
  onSelect: (s: DailyWorkoutSettlement) => void;
  onDelete?: (s: DailyWorkoutSettlement) => void | Promise<void>;
  onCollect?: (s: DailyWorkoutSettlement) => void | Promise<void>;
  onRequestSettle?: (dateKey: string) => void | Promise<void>;
  settlePending?: boolean;
}

export function WorkoutGradeHistory({
  settlements,
  workouts,
  browseDateKey,
  onBrowseDateChange,
  onSelect,
  onDelete,
  onCollect,
  onRequestSettle,
  settlePending,
}: WorkoutGradeHistoryProps) {
  return (
    <SettlementGradeCompare
      settlements={settlements}
      browseDateKey={browseDateKey}
      onBrowseDateChange={onBrowseDateChange}
      onSelect={onSelect}
      onDelete={onDelete}
      onCollect={onCollect}
      onRequestSettle={onRequestSettle}
      settlePending={settlePending}
      renderSubtitle={(s) => {
        const dayLogs = workouts.filter((w) =>
          isSameDateKey(w.logDate, s.logDate),
        );
        const duration = formatDurationShort(s.durationMinutes);

        return (
          <>
            {duration}
            {s.activeCalories > 0 && ` · ${s.activeCalories} 大卡`}
            {dayLogs.length > 0 && ` · ${dayLogs.length} 項重訓`}
          </>
        );
      }}
      renderDetail={(s) => {
        const logs =
          s.manualLogs?.length > 0
            ? s.manualLogs
            : workouts
                .filter((w) => isSameDateKey(w.logDate, s.logDate))
                .map((w) => ({
                  exerciseName: w.exerciseName,
                  weightKg: w.weightKg,
                  reps: w.reps,
                  sets: w.sets,
                  setLines: w.setDetails?.map((d) => ({
                    weightKg: d.weightKg ?? w.weightKg,
                    reps: d.reps,
                  })),
                  loadType: w.loadType,
                }));

        if (!logs.length) {
          return (
            <p className="text-xs text-text-muted">這天沒有訓練明細可顯示</p>
          );
        }

        return (
          <ul className="space-y-2">
            {logs.map((log, i) => {
              const lines =
                log.setLines && log.setLines.length > 0
                  ? formatSettlementSetLines(log.setLines, {
                      unilateral: log.loadType === "unilateral",
                    })
                  : `${log.weightKg}kg×${log.reps}×${log.sets}`;
              return (
                <li
                  key={`${log.exerciseName}-${i}`}
                  className="rounded-lg border border-border/60 bg-bg-app px-2.5 py-2"
                >
                  <p className="text-xs font-semibold text-accent-light">
                    {log.exerciseName}
                  </p>
                  <p className="mt-0.5 text-[11px] tabular-nums text-text-muted">
                    {lines}
                  </p>
                </li>
              );
            })}
          </ul>
        );
      }}
    />
  );
}
