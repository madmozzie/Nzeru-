import type { LabExercise } from "@/lib/types";

import { FeedbackPanel } from "@/components/feedback-panel";
import { LabExerciseShell } from "@/components/lab-exercise-shell";
import { ReflectionBox } from "@/components/reflection-box";

type PromptExercise = Extract<LabExercise, { id: "prompt-improvement" }>;

export function PromptImprovementExercise({
  exercise,
}: {
  exercise: PromptExercise;
}) {
  return (
    <LabExerciseShell
      id={exercise.id}
      eyebrow="Exercício 1"
      title={exercise.title}
      goal={exercise.goal}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[1.5rem] border border-[var(--line)] bg-white p-5">
          <p className="text-sm font-semibold text-[var(--muted)]">Prompt inicial</p>
          <p className="mt-3 font-serif text-2xl text-[var(--ink)]">
            {exercise.originalPrompt}
          </p>
        </div>
        <div className="rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface-soft)] p-5">
          <p className="text-sm font-semibold text-[var(--muted)]">Prompt melhorado</p>
          <p className="mt-3 text-base leading-7 text-[var(--ink)]">
            {exercise.improvedPrompt}
          </p>
        </div>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {exercise.improvements.map((item) => (
          <FeedbackPanel key={item} title="Melhoria aplicada" body={item} tone="success" />
        ))}
      </div>
      <div className="mt-6">
        <ReflectionBox text={exercise.reflection} />
      </div>
    </LabExerciseShell>
  );
}
