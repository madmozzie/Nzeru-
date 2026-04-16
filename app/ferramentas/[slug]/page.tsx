import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SectionHeading } from "@/components/section-heading";
import { ToolDetailHero } from "@/components/tool-detail-hero";
import { ToolRiskBox } from "@/components/tool-risk-box";
import { ToolUseCaseList } from "@/components/tool-use-case-list";
import { getResourceBySlug } from "@/data/resources";
import { getToolkitBySlug } from "@/data/toolkits";
import { getToolBySlug, tools } from "@/data/tools";

export async function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  return {
    title: tool?.title ?? "Ferramenta",
    description: tool?.description,
  };
}

export default async function FerramentaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  const relatedToolkit = getToolkitBySlug(tool.relatedToolkitSlug);
  const relatedResource = getResourceBySlug(tool.relatedResourceSlug);
  const alternativeTools = tool.alternativeSlugs
    .map((alternativeSlug) => getToolBySlug(alternativeSlug))
    .filter((item): item is NonNullable<typeof item> => item !== undefined);

  return (
    <>
      <ToolDetailHero tool={tool} />

      <section className="page-section">
        <div className="mx-auto max-w-7xl space-y-8 px-5 md:px-8">
          <article className="card-base">
            <SectionHeading
              eyebrow="O que esta ferramenta é"
              title="Uma leitura crítica antes de usar."
              description={tool.whatItIs}
            />
          </article>

          <div className="grid gap-6 lg:grid-cols-2">
            <ToolUseCaseList title="Para o que é útil" items={tool.usefulFor} />
            <ToolUseCaseList title="Quem pode beneficiar" items={tool.whoItMayHelp} />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <ToolUseCaseList
              title="Bons casos de uso académico"
              items={tool.goodAcademicUseCases}
            />
            <ToolUseCaseList
              title="Maus usos ou dependência indevida"
              items={tool.poorUseCases}
              tone="warm"
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <ToolUseCaseList title="Pontos fortes" items={tool.strengths} />
            <ToolRiskBox title="Limitações" items={tool.limitations} />
          </div>

          <ToolRiskBox
            title="Checkpoint de integridade e ética"
            body={tool.integrityCheckpoint}
            tone="danger"
          />

          <ToolRiskBox
            title="Atenção a dados e privacidade"
            body={tool.privacyCaution}
            tone="warm"
          />

          <article className="card-base">
            <p className="eyebrow">Fluxo sugerido em termos Nzeru</p>
            <ol className="mt-6 space-y-4 text-base leading-7 text-[var(--muted)]">
              {tool.workflow.map((step, index) => (
                <li key={step} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--surface-soft)] text-sm font-semibold text-[var(--ink)]">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </article>

          <div className="grid gap-6 lg:grid-cols-2">
            <article className="card-base">
              <p className="eyebrow">Ferramentas alternativas</p>
              {alternativeTools.length ? (
                <div className="mt-5 space-y-4">
                  {alternativeTools.map((alternative) => (
                    <div
                      key={alternative.slug}
                      className="rounded-[1.25rem] border border-[var(--line)] bg-white p-4"
                    >
                      <h3 className="font-serif text-2xl text-[var(--ink)]">
                        {alternative.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                        {alternative.description}
                      </p>
                      <Link
                        href={`/ferramentas/${alternative.slug}`}
                        className="mt-3 inline-flex text-sm font-semibold text-[var(--accent-strong)]"
                      >
                        Abrir ferramenta
                      </Link>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-base leading-7 text-[var(--muted)]">
                  Esta ferramenta foi posicionada mais como referência única nesta
                  fase do catálogo.
                </p>
              )}
            </article>

            <article className="card-base">
              <p className="eyebrow">Relacionar antes de decidir</p>
              {relatedToolkit ? (
                <div className="rounded-[1.25rem] border border-[var(--line)] bg-white p-4">
                  <p className="text-sm font-semibold text-[var(--ink)]">Toolkit relacionado</p>
                  <h3 className="mt-2 font-serif text-2xl text-[var(--ink)]">
                    {relatedToolkit.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                    {relatedToolkit.shortDescription}
                  </p>
                  <Link
                    href={`/toolkits/${relatedToolkit.slug}`}
                    className="mt-4 inline-flex text-sm font-semibold text-[var(--accent-strong)]"
                  >
                    Abrir toolkit
                  </Link>
                </div>
              ) : null}

              {relatedResource ? (
                <div className="mt-4 rounded-[1.25rem] border border-[var(--line)] bg-white p-4">
                  <p className="text-sm font-semibold text-[var(--ink)]">Recurso relacionado</p>
                  <h3 className="mt-2 font-serif text-2xl text-[var(--ink)]">
                    {relatedResource.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                    {relatedResource.description}
                  </p>
                  <Link
                    href={`/biblioteca#${relatedResource.slug}`}
                    className="mt-4 inline-flex text-sm font-semibold text-[var(--accent-strong)]"
                  >
                    Abrir recurso
                  </Link>
                </div>
              ) : null}
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
