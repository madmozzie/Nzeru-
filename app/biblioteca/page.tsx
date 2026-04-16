import type { Metadata } from "next";

import { CuratedReferenceCard } from "@/components/curated-reference-card";
import { CuratedReferenceSection } from "@/components/curated-reference-section";
import { HeroSection } from "@/components/hero-section";
import { ResourceDownloadCard } from "@/components/resource-download-card";
import { ResourceLibraryClient } from "@/components/resource-library-client";
import { SectionHeading } from "@/components/section-heading";
import {
  curatedReferences,
  curatedReferenceThemeLabels,
  resources,
} from "@/data/resources";
import type { CuratedReferenceTheme } from "@/lib/types";

export const metadata: Metadata = {
  title: "Biblioteca",
  description:
    "Biblioteca de recursos credíveis, documentos oficiais, guias académicos e materiais práticos para uso responsável de IA.",
};

const curatedThemes = Object.keys(
  curatedReferenceThemeLabels,
) as CuratedReferenceTheme[];

const priorityReferenceSlugs = [
  "unesco-guia-ia-generativa-educacao-pesquisa",
  "unesco-ethics-ai-recommendation",
  "eu-ai-act-resumo",
  "intic-ia-desafios-oportunidades",
];

const priorityReferences = priorityReferenceSlugs
  .map((slug) => curatedReferences.find((reference) => reference.slug === slug))
  .filter((reference) => reference !== undefined);

const featuredResources = resources.filter((resource) => resource.featured).slice(0, 4);

export default function BibliotecaPage() {
  const groupedCuratedReferences = curatedThemes
    .map((theme) => ({
      theme,
      items: curatedReferences.filter(
        (reference) =>
          reference.theme === theme &&
          !priorityReferenceSlugs.includes(reference.slug),
      ),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <>
      <HeroSection
        eyebrow="Biblioteca"
        title="Recursos credíveis primeiro, materiais práticos depois."
        description="A Biblioteca reúne documentos oficiais, guias académicos, referências verificadas e materiais de apoio do Nzeru. A ordem foi pensada para dar prioridade ao que tem mais peso institucional e utilidade académica."
        actions={[
          { href: "#recursos-crediveis", label: "Ver recursos credíveis" },
          { href: "#materiais-praticos", label: "Ver materiais práticos", tone: "secondary" },
        ]}
        aside={
          <div>
            <p className="eyebrow">Como ler esta página</p>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-[var(--muted)]">
              <li>Primeiro aparecem documentos e referências mais credíveis.</li>
              <li>Depois vêm as restantes fontes externas agrupadas por tema.</li>
              <li>No fim ficam os materiais práticos do Nzeru para usar no dia a dia.</li>
            </ul>
          </div>
        }
      />

      <section id="recursos-crediveis" className="page-section pt-4">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Recursos credíveis"
            title="Documentos oficiais, guias fortes e referências com maior peso académico."
            description="Esta secção destaca primeiro o que é mais sólido para enquadramento, política, ética, governação e orientação educativa."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {priorityReferences.map((reference) => (
              <CuratedReferenceCard key={reference.slug} reference={reference} />
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Fontes por tema"
            title="Outras referências externas agrupadas para aprofundar com método."
            description="Mantivemos a organização por tema para facilitar leitura académica e reaproveitamento em páginas, workshops e materiais institucionais."
          />

          <div className="mt-12 space-y-14">
            {groupedCuratedReferences.map((group) => (
              <CuratedReferenceSection
                key={group.theme}
                theme={group.theme}
                references={group.items}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="materiais-praticos" className="page-section">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Materiais práticos"
            title="Checklists, templates e folhas rápidas para aplicar sem perder tempo."
            description="Estes materiais continuam importantes, mas aparecem depois das referências mais credíveis para deixar a hierarquia mais clara."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featuredResources.map((resource) => (
              <ResourceDownloadCard key={resource.slug} resource={resource} />
            ))}
          </div>

          <div className="mt-12">
            <SectionHeading
              eyebrow="Biblioteca prática"
              title="Procure materiais Nzeru por categoria ou necessidade."
              description="Use os filtros quando já souber o tipo de apoio que procura."
            />
            <div className="mt-10">
              <ResourceLibraryClient />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
