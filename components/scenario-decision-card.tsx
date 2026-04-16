"use client";

import { useState } from "react";

import { FeedbackPanel } from "@/components/feedback-panel";
import { LabExerciseShell } from "@/components/lab-exercise-shell";
import { ReflectionBox } from "@/components/reflection-box";
import type { LabExercise } from "@/lib/types";
import { cn } from "@/lib/utils";

type ScenarioExercise = Extract<LabExercise, { id: "scenario-decisions" }>;

export function ScenarioDecisionCard({
  exercise,
}: {
  exercise: ScenarioExercise;
}) {
  const [activeId, setActiveId] = useState(exercise.items[0]?.id ?? "");
  const activeItem = exercise.items.find((item) => item.id === activeId);

  return (
    <LabExerciseShell
      id={exercise.id}
      eyebrow="Exercício 5"
      title={exercise.title}
      goal={exercise.goal}
    >
      <div className="grid gap-4 md:grid-cols-3">
        {exercise.items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveId(item.id)}
            className={cn(
              "rounded-[1.5rem] border p-4 text-left transition",
              activeId === item.id
                ? "border-[var(--accent)] bg-[rgba(31,103,86,0.12)]"
                : "border-[var(--line)] bg-white",
            )}
          >
            <p className="font-semibold text-[var(--ink)]">{item.title}</p>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{item.prompt}</p>
          </button>
        ))}
      </div>
      {activeItem ? (
        <div className="mt-6">
          <FeedbackPanel
            title="Orientação sugerida"
            body={activeItem.answer}
            tone="info"
          />
        </div>
      ) : null}
      <div className="mt-6">
        <ReflectionBox text={exercise.reflection} />
      </div>
    </LabExerciseShell>
  );
}
