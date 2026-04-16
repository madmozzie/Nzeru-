import type { Metadata } from "next";
import Link from "next/link";

import { FilterBar } from "@/components/filter-bar";
import { HeroSection } from "@/components/hero-section";
import { ResourceDownloadCard } from "@/components/resource-download-card";
import { SectionHeading } from "@/components/section-heading";
import { ToolCard } from "@/components/tool-card";
import { resources } from "@/data/resources";
import { tools } from "@/data/tools";
import { toolkits } from "@/data/toolkits";
import type { ToolkitCategory } from "@/lib/types";

const freeAcademicTools = [
  {
    name: "Zotero",
    category: "Referências e bibliografia",
    purpose: "Organizar fontes, PDFs, notas e citações",
    whatItDoes:
      "Recolhe, organiza, anota, cita e partilha fontes de investigação.",
    quickFacts: [
      "Gratuito",
      "Open source",
      "Útil para biblioteca pessoal de investigação",
    ],
    bestFor: "estudantes, docentes, pesquisadores",
    caution:
      "Não substitui leitura crítica nem valida automaticamente a qualidade das fontes.",
    group: "Organizar referências",
    url: "https://www.zotero.org/",
  },
  {
    name: "Google Scholar",
    category: "Descoberta de literatura",
    purpose: "Encontrar literatura académica de forma ampla",
    whatItDoes:
      "Pesquisa artigos, teses, livros, abstracts e outras fontes académicas; mostra citações e trabalhos relacionados.",
    quickFacts: [
      "Gratuito",
      "Bom para pesquisa ampla inicial",
      "Útil para seguir citações e autores",
    ],
    bestFor: "todos os públicos",
    caution:
      "Os resultados precisam de triagem; nem tudo tem a mesma qualidade.",
    group: "Procurar literatura",
    url: "https://scholar.google.com/",
  },
  {
    name: "Semantic Scholar",
    category: "Descoberta assistida por IA",
    purpose: "Encontrar literatura relevante mais depressa",
    whatItDoes:
      "Ferramenta gratuita de pesquisa científica com apoio de IA para descoberta e compreensão de literatura.",
    quickFacts: ["Gratuito", "Foco em literatura científica"],
    bestFor: "estudantes avançados, pesquisadores, docentes",
    caution:
      "Use como apoio à descoberta, não como substituto da revisão humana.",
    group: "Procurar literatura",
    url: "https://www.semanticscholar.org/",
  },
  {
    name: "NotebookLM",
    category: "Leitura orientada por fontes",
    purpose: "Estudar e conversar com materiais carregados pelo utilizador",
    whatItDoes:
      "Permite criar notebooks com PDFs, Docs, Slides, websites e outros materiais e fazer perguntas com base nessas fontes.",
    quickFacts: [
      "Tem plano gratuito",
      "Permite múltiplas fontes por notebook",
      "Útil para estudo guiado por documentos",
    ],
    bestFor: "leitura, preparação de aulas, revisão de materiais",
    caution:
      "Depende da qualidade das fontes carregadas; não é motor de pesquisa académica principal.",
    group: "Ler e estudar com fontes",
    url: "https://notebooklm.google.com/",
  },
  {
    name: "Elicit",
    category: "Revisão de literatura",
    purpose: "Apoiar exploração de perguntas de investigação e comparação de papers",
    whatItDoes:
      "Pesquisa papers, resume resultados, compara estudos e ajuda em fluxos de revisão de literatura.",
    quickFacts: [
      "Tem plano Basic gratuito",
      "Pesquisa em grande base de papers",
      "Inclui relatórios automáticos limitados no plano gratuito",
    ],
    bestFor: "revisão exploratória, triagem inicial, comparação de artigos",
    caution:
      "Não trate resultados automáticos como revisão final ou síntese definitiva.",
    group: "Procurar literatura",
    url: "https://elicit.com/",
  },
  {
    name: "Connected Papers",
    category: "Mapeamento visual de literatura",
    purpose: "Ver conexões entre papers",
    whatItDoes:
      "Cria grafos visuais a partir de um paper de origem para explorar trabalhos relacionados.",
    quickFacts: [
      "Tem tier gratuito",
      "Muito útil para perceber clusters e vizinhanças bibliográficas",
    ],
    bestFor: "revisão de literatura, descoberta de autores e linhas de investigação",
    caution:
      "É complementar à pesquisa; não substitui bases académicas e leitura.",
    group: "Explorar conexões entre papers",
    url: "https://www.connectedpapers.com/",
  },
  {
    name: "Consensus",
    category: "Pesquisa de evidência científica",
    purpose: "Responder perguntas com base em literatura peer-reviewed",
    whatItDoes:
      "Pesquisa investigação académica peer-reviewed e ajuda a sintetizar achados.",
    quickFacts: [
      "Pesquisa gratuita disponível",
      "Foco em estudos peer-reviewed",
    ],
    bestFor:
      "perguntas factuais baseadas em evidência, visão rápida do estado da literatura",
    caution:
      "Use para orientação inicial; confirme sempre nos artigos originais.",
    group: "Procurar literatura",
    url: "https://consensus.app/",
  },
] as const;

const freeAcademicToolGroups = [
  "Procurar literatura",
  "Organizar referências",
  "Ler e estudar com fontes",
  "Explorar conexões entre papers",
] as const;

export const metadata: Metadata = {
  title: "Guias e Ferramentas",
};

const categories = Array.from(
  new Set(toolkits.map((toolkit) => toolkit.category)),
) as ToolkitCategory[];
const featuredTools = tools.filter((tool) => tool.featured).slice(0, 3);
const featuredResources = resources.filter((resource) => resource.featured).slice(0, 3);

export default function ToolkitsPage() {
  return (
    <>
      <HeroSection
        eyebrow="Guias e Ferramentas"
        title="Uma entrada mais simples: primeiro escolha um guia, depois a ferramenta certa."
        description="Esta página junta o essencial num só lugar. Em vez de navegar entre muitas categorias logo no início, você pode começar por um guia prático, ver ferramentas úteis e abrir materiais de apoio quando precisar."
        actions={[
          { href: "/#orientacao", label: "Começar pelo básico" },
          { href: "/integridade", label: "Rever integridade", tone: "secondary" },
        ]}
        aside={
          <div>
            <p className="eyebrow">Fluxo simples</p>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-[var(--muted)]">
              <li>Guia: explica o que fazer e em que ordem.</li>
              <li>Ferramenta: ajuda a executar uma parte do trabalho.</li>
              <li>Recurso: dá apoio rápido com checklist, template ou folha prática.</li>
            </ul>
          </div>
        }
      />

      <section className="page-section">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow="GUIAS"
            title="Comece pelo problema que quer resolver."
            description="Escolha um guia para perceber quando a IA ajuda, quais passos seguir e que riscos vigiar antes de abrir qualquer ferramenta."
          />
          <div className="mt-10">
            <FilterBar toolkits={toolkits} categories={categories} />
          </div>
        </div>
      </section>

      <section className="page-section pt-2">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow="FERRAMENTAS"
            title="Ferramentas úteis para continuar depois do guia."
            description="Estas opções ajudam em pesquisa, escrita, leitura, citações e ensino. Se precisar de mais detalhe, abra o catálogo completo."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>

          <div className="mt-14 rounded-[28px] border border-[var(--line)] bg-[var(--paper-muted)] p-6 md:p-8">
            <div className="max-w-3xl">
              <p className="eyebrow">Ferramentas gratuitas para trabalho académico</p>
              <h3 className="mt-3 font-serif text-3xl text-[var(--ink)]">
                Opções gratuitas úteis para procurar, organizar, ler e comparar fontes.
              </h3>
              <p className="mt-4 text-base leading-7 text-[var(--muted)]">
                Estas ferramentas ajudam em fases diferentes do trabalho académico:
                procurar literatura, organizar referências, ler melhor, comparar
                estudos e verificar evidência. Nenhuma substitui julgamento académico,
                leitura crítica ou verificação das fontes.
              </p>
            </div>

            <div className="mt-10 space-y-10">
              {freeAcademicToolGroups.map((group) => {
                const items = freeAcademicTools.filter((tool) => tool.group === group);

                return (
                  <section key={group}>
                    <h4 className="font-serif text-2xl text-[var(--ink)]">{group}</h4>
                    <div className="mt-5 grid gap-6 md:grid-cols-2">
                      {items.map((tool) => (
                        <article key={tool.name} className="card-base h-full">
                          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent-strong)]">
                            {tool.category}
                          </p>
                          <h5 className="mt-4 font-serif text-2xl text-[var(--ink)]">
                            {tool.name}
                          </h5>

                          <div className="mt-5 space-y-4 text-sm leading-7 text-[var(--muted)]">
                            <p>
                              <strong className="text-[var(--ink)]">Propósito:</strong>{" "}
                              {tool.purpose}
                            </p>
                            <p>
                              <strong className="text-[var(--ink)]">O que faz:</strong>{" "}
                              {tool.whatItDoes}
                            </p>
                            <div>
                              <strong className="text-[var(--ink)]">Factos rápidos:</strong>
                              <ul className="mt-2 space-y-1">
                                {tool.quickFacts.map((fact) => (
                                  <li key={fact}>• {fact}</li>
                                ))}
                              </ul>
                            </div>
                            <p>
                              <strong className="text-[var(--ink)]">Melhor para:</strong>{" "}
                              {tool.bestFor}
                            </p>
                            <p>
                              <strong className="text-[var(--ink)]">Limites / cuidado:</strong>{" "}
                              {tool.caution}
                            </p>
                          </div>

                          <a
                            href={tool.url}
                            target="_blank"
                            rel="noreferrer"
                            className="button-secondary mt-6 inline-flex"
                          >
                            Abrir site externo
                          </a>
                        </article>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>

            <p className="mt-8 text-sm leading-7 text-[var(--muted)]">
              Use estas ferramentas como apoio ao processo académico — não como
              substituto de autoria, leitura rigorosa, verificação de referências
              ou decisão pedagógica.
            </p>
          </div>

          <div className="mt-8">
            <Link href="/ferramentas" className="button-secondary">
              Abrir catálogo completo de ferramentas
            </Link>
          </div>
        </div>
      </section>

      <section className="page-section pt-2">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow="MATERIAIS RÁPIDOS"
            title="Checklists, templates e folhas práticas para usar sem complicação."
            description="Se já sabe o que quer fazer, estes materiais ajudam a passar à prática rapidamente."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredResources.map((resource) => (
              <ResourceDownloadCard key={resource.slug} resource={resource} />
            ))}
          </div>
          <div className="mt-8">
            <Link href="/biblioteca" className="button-secondary">
              Abrir biblioteca de recursos
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
