import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { quizItems } from "@/data/quiz-items";
import { getResourceBySlug } from "@/data/resources";
import { getToolBySlug } from "@/data/tools";
import {
  audienceLabels,
  getToolkitBySlug,
  toolkitCategoryLabels,
  toolkits,
} from "@/data/toolkits";

export async function generateStaticParams() {
  return toolkits.map((toolkit) => ({ slug: toolkit.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const toolkit = getToolkitBySlug(slug);

  return {
    title: toolkit?.title ?? "Toolkit",
    description: toolkit?.shortDescription,
  };
}

export default async function ToolkitDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const toolkit = getToolkitBySlug(slug);

  if (!toolkit) {
    notFound();
  }

  const nextToolkit = getToolkitBySlug(toolkit.nextToolkitSlug);
  const relatedResource = getResourceBySlug(toolkit.relatedResourceSlug);
  const relatedTool = getToolBySlug(toolkit.relatedToolSlug);
  const quiz = quizItems.find((item) => item.id === toolkit.selfCheckId);

  return (
    <>
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-8 md:px-8 md:py-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.8fr)]">
        <div className="card-base bg-[radial-gradient(circle_at_top_left,rgba(31,103,86,0.15),transparent_42%),linear-gradient(180deg,#fffdf8_0%,#f3ede1_100%)] p-8 md:p-12">
          <p className="eyebrow">{toolkitCategoryLabels[toolkit.category]}</p>
          <h1 className="mt-4 font-serif text-4xl leading-none text-[var(--ink)] md:text-6xl">
            {toolkit.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[var(--muted)]">
            {toolkit.intro}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/toolkits" className="button-primary">
              Voltar à biblioteca
            </Link>
            <Link href="/practice-lab" className="button-secondary">
              Ir para o laboratório
            </Link>
          </div>
        </div>
        <aside className="card-base">
          <p className="eyebrow">Visão rápida</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="pill pill-accent">{toolkitCategoryLabels[toolkit.category]}</span>
            <span className="pill">{toolkit.level}</span>
          </div>
          <p className="mt-5 text-sm font-semibold text-[var(--ink)]">Público</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {toolkit.audience.map((item) => (
              <span key={item} className="rounded-full border border-[var(--line)] px-3 py-1 text-xs text-[var(--muted)]">
                {audienceLabels[item]}
              </span>
            ))}
          </div>
          {relatedResource ? (
            <div className="mt-6 rounded-[1.25rem] border border-[var(--line)] bg-[var(--surface-soft)] p-4">
              <p className="text-sm font-semibold text-[var(--ink)]">Recurso relacionado</p>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{relatedResource.title}</p>
              <Link href={`/biblioteca#${relatedResource.slug}`} className="mt-3 inline-flex text-sm font-semibold text-[var(--accent-strong)]">
                Ver recursos
              </Link>
            </div>
          ) : null}
          {relatedTool ? (
            <div className="mt-4 rounded-[1.25rem] border border-[var(--line)] bg-[var(--surface-soft)] p-4">
              <p className="text-sm font-semibold text-[var(--ink)]">Ferramenta relacionada</p>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{relatedTool.title}</p>
              <Link href={`/ferramentas/${relatedTool.slug}`} className="mt-3 inline-flex text-sm font-semibold text-[var(--accent-strong)]">
                Ver ferramentas
              </Link>
            </div>
          ) : null}
        </aside>
      </section>

      <section className="page-section">
        <div className="mx-auto max-w-7xl space-y-8 px-5 md:px-8">
          <article className="card-base">
            <p className="eyebrow">O que este toolkit oferece</p>
            <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
              {toolkit.shortDescription}
            </p>
            <div className="mt-8">
              <h2 className="font-serif text-3xl text-[var(--ink)]">Para quem ele foi pensado</h2>
              <ul className="mt-5 space-y-3 text-base leading-7 text-[var(--muted)]">
                {toolkit.whoItIsFor.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <article className="grid gap-6 lg:grid-cols-2">
            <div className="card-base">
              <p className="eyebrow">Quando este toolkit ajuda</p>
              <ul className="mt-5 space-y-3 text-base leading-7 text-[var(--muted)]">
                {toolkit.whenItHelps.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card-base">
              <p className="eyebrow">Quando não convém depender dele</p>
              <ul className="mt-5 space-y-3 text-base leading-7 text-[var(--muted)]">
                {toolkit.whenNotToRelyOnIt.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[var(--gold-strong)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <article className="card-base">
            <p className="eyebrow">Método passo a passo</p>
            <ol className="mt-6 space-y-4 text-base leading-7 text-[var(--muted)]">
              {toolkit.methodSteps.map((step, index) => (
                <li key={step} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--surface-soft)] text-sm font-semibold text-[var(--ink)]">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </article>

          <article className="card-base">
            <p className="eyebrow">Erros comuns</p>
            <ul className="mt-5 space-y-3 text-base leading-7 text-[var(--muted)]">
              {toolkit.commonMistakes.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[var(--gold-strong)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="card-base bg-[var(--surface-soft)] shadow-none">
            <p className="eyebrow">Checkpoint ético</p>
            <p className="mt-5 font-serif text-3xl text-[var(--ink)]">
              {toolkit.ethicalCheckpoint}
            </p>
          </article>

          <article className="grid gap-6 lg:grid-cols-2">
            <div className="card-base">
              <p className="eyebrow">Cenário</p>
              <h2 className="mt-4 font-serif text-3xl text-[var(--ink)]">
                {toolkit.scenario.title}
              </h2>
              <p className="mt-5 text-base leading-7 text-[var(--muted)]">
                {toolkit.scenario.context}
              </p>
            </div>
            <div className="card-base">
              <p className="eyebrow">Como este toolkit responde</p>
              <p className="mt-5 text-base leading-7 text-[var(--muted)]">
                {toolkit.scenario.response}
              </p>
            </div>
          </article>

          {quiz ? (
            <article className="card-base">
              <p className="eyebrow">Mini autoavaliação</p>
              <h2 className="mt-4 font-serif text-3xl text-[var(--ink)]">
                {quiz.question}
              </h2>
              <div className="mt-6 space-y-4">
                {quiz.options.map((option) => (
                  <div
                    key={option.label}
                    className="rounded-[1.25rem] border border-[var(--line)] bg-white p-4"
                  >
                    <p className="font-medium text-[var(--ink)]">{option.label}</p>
                    <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                      {option.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          ) : null}

          <article className="grid gap-6 lg:grid-cols-2">
            {relatedResource ? (
              <div className="card-base">
                <p className="eyebrow">Recurso relacionado</p>
                <h3 className="mt-4 font-serif text-3xl text-[var(--ink)]">
                  {relatedResource.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-[var(--muted)]">
                  {relatedResource.description}
                </p>
                <p className="mt-4 text-sm leading-6 text-[var(--muted)]">
                  <strong className="text-[var(--ink)]">Quando usar:</strong>{" "}
                  {relatedResource.whenToUse}
                </p>
                <Link href={`/biblioteca#${relatedResource.slug}`} className="mt-5 inline-flex text-sm font-semibold text-[var(--accent-strong)]">
                  Abrir hub de recursos
                </Link>
              </div>
            ) : null}
            {relatedTool ? (
              <div className="card-base">
                <p className="eyebrow">Ferramenta relacionada</p>
                <h3 className="mt-4 font-serif text-3xl text-[var(--ink)]">
                  {relatedTool.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-[var(--muted)]">
                  {relatedTool.description}
                </p>
                <p className="mt-4 text-sm leading-6 text-[var(--muted)]">
                  <strong className="text-[var(--ink)]">Melhor para:</strong>{" "}
                  {relatedTool.usefulFor[0]}
                </p>
                <Link href={`/ferramentas/${relatedTool.slug}`} className="mt-5 inline-flex text-sm font-semibold text-[var(--accent-strong)]">
                  Abrir página de ferramentas
                </Link>
              </div>
            ) : null}
          </article>

          <article className="card-base bg-[var(--ink)] text-white">
            <p className="eyebrow text-[#f6e7c6]">Próximo toolkit recomendado</p>
            <h2 className="mt-4 font-serif text-3xl">
              {nextToolkit?.title ?? "Continue na biblioteca"}
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-7 text-white/80">
              {nextToolkit?.shortDescription ??
                "Escolha o próximo toolkit com base na sua necessidade de aprendizagem, autoria ou verificação."}
            </p>
            <Link
              href={nextToolkit ? `/toolkits/${nextToolkit.slug}` : "/toolkits"}
              className="button-inverse mt-6"
            >
              Abrir próximo toolkit
            </Link>
          </article>
        </div>
      </section>
    </>
  );
}
