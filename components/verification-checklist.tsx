"use client";

import { useMemo, useState } from "react";

import { LabExerciseShell } from "@/components/lab-exercise-shell";
import { ReflectionBox } from "@/components/reflection-box";
import { ScoreBadge } from "@/components/score-badge";
import type { LabExercise } from "@/lib/types";

type ChecklistExercise = Extract<LabExercise, { id: "verification-checklist" }>;

export function VerificationChecklist({
  exercise,
}: {
  exercise: ChecklistExercise;
}) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const score = useMemo(
    () => exercise.items.filter((item) => checked[item]).length,
    [checked, exercise.items],
  );

  return (
    <LabExerciseShell
      id={exercise.id}
      eyebrow="Exercício 4"
      title={exercise.title}
      goal={exercise.goal}
    >
      <div className="mb-6">
        <ScoreBadge current={score} total={exercise.items.length} />
      </div>
      <div className="space-y-3">
        {exercise.items.map((item) => (
          <label
            key={item}
            className="flex items-start gap-3 rounded-[1.25rem] border border-[var(--line)] bg-white p-4"
          >
            <input
              type="checkbox"
              checked={Boolean(checked[item])}
              onChange={(event) =>
                setChecked((current) => ({
                  ...current,
                  [item]: event.target.checked,
                }))
              }
              className="mt-1 h-4 w-4"
            />
            <span className="text-base leading-7 text-[var(--ink)]">{item}</span>
          </label>
        ))}
      </div>
      <div className="mt-6">
        <ReflectionBox text={exercise.reflection} />
      </div>
    </LabExerciseShell>
  );
}
