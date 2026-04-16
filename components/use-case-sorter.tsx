"use client";

import { useMemo, useState } from "react";

import { FeedbackPanel } from "@/components/feedback-panel";
import { LabExerciseShell } from "@/components/lab-exercise-shell";
import { ReflectionBox } from "@/components/reflection-box";
import { ScoreBadge } from "@/components/score-badge";
import type { LabExercise } from "@/lib/types";
import { cn } from "@/lib/utils";

type SorterExercise = Extract<LabExercise, { id: "use-case-sorter" }>;

const choices = [
  { value: "aceitavel", label: "Aceitável" },
  { value: "questionavel", label: "Questionável" },
  { value: "inaceitavel", label: "Inaceitável" },
] as const;

export function UseCaseSorter({ exercise }: { exercise: SorterExercise }) {
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const score = useMemo(
    () =>
      exercise.items.filter((item) => answers[item.id] === item.answer).length,
    [answers, exercise.items],
  );

  return (
    <LabExerciseShell
      id={exercise.id}
      eyebrow="Exercício 2"
      title={exercise.title}
      goal={exercise.goal}
    >
      <div className="mb-6">
        <ScoreBadge current={score} total={exercise.items.length} />
      </div>
      <div className="space-y-5">
        {exercise.items.map((item) => {
          const selected = answers[item.id];
          return (
            <div
              key={item.id}
              className="rounded-[1.5rem] border border-[var(--line)] bg-white p-5"
            >
              <p className="text-base leading-7 text-[var(--ink)]">{item.prompt}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {choices.map((choice) => {
                  const active = selected === choice.value;
                  const correct = item.answer === choice.value;
                  return (
                    <button
                      key={choice.value}
                      type="button"
                      onClick={() =>
                        setAnswers((current) => ({
                          ...current,
                          [item.id]: choice.value,
                        }))
                      }
                      className={cn(
                        "rounded-full border px-4 py-2 text-sm font-medium transition",
                        active && correct && "border-[var(--accent)] bg-[rgba(31,103,86,0.12)] text-[var(--accent-strong)]",
                        active && !correct && "border-[#c88d84] bg-[#f7e3df] text-[#864a43]",
                        !active && "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]",
                      )}
                    >
                      {choice.label}
                    </button>
                  );
                })}
              </div>
              {selected ? (
                <div className="mt-4">
                  <FeedbackPanel
                    title="Comentário"
                    body={item.feedback}
                    tone={selected === item.answer ? "success" : "warning"}
                  />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
      <div className="mt-6">
        <ReflectionBox text={exercise.reflection} />
      </div>
    </LabExerciseShell>
  );
}
