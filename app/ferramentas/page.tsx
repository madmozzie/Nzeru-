import type { Metadata } from "next";
import Link from "next/link";

import { HeroSection } from "@/components/hero-section";
import { SectionHeading } from "@/components/section-heading";
import { ToolComparisonCard } from "@/components/tool-comparison-card";
import { ToolCard } from "@/components/tool-card";
import { ToolsCatalogClient } from "@/components/tools-catalog-client";
import { tools } from "@/data/tools";

export const metadata: Metadata = {
  title: "Ferramentas",
  description:
    "Catálogo de ferramentas para uso académico com enquadramento crítico, tarefas sugeridas, riscos e crosslinks com toolkits e recursos.",
};

const featuredTools = tools.filter((tool) => tool.featured).slice(0, 3);

export default function FerramentasPage() {
  return (
    <>
      <HeroSection
        eyebrow="Catálogo completo"
        title="Ferramentas para trabalho académico real, sem transformar o site numa loja de apps."
        description="Se estiver em dúvida, comece primeiro em Guias e Ferramentas. Esta página é a biblioteca completa para quem já sabe melhor o tipo de tarefa que quer apoiar."
        actions={[
          { href: "/toolkits", label: "Voltar a Guias e Ferramentas" },
          { href: "/biblioteca", label: "Ver biblioteca", tone: "secondary" },
        ]}
        aside={
          <div>
            <p className="eyebrow">Como usar este catálogo</p>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-[var(--muted)]">
              <li>Procure pela tarefa, não pela marca.</li>
              <li>Leia primeiro quando ajuda e quando falha.</li>
              <li>Se estiver a começar, volte ao hub principal.</li>
            </ul>
          </div>
        }
      />

      <section className="page-section pt-2">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {[
              {
                title: "Pesquisa",
                body: "Abrir perguntas, mapear literatura e comparar pistas de leitura.",
              },
              {
                title: "Citações",
                body: "Rastrear contexto de citações, referências e verificação bibliográfica.",
              },
              {
                title: "Financiamento",
                body: "Explorar grants, prioridades e contexto para propostas e candidaturas.",
              },
              {
                title: "Escrita",
                body: "Rever linguagem, estrutura e clareza sem apagar autoria.",
              },
              {
                title: "Ensino",
                body: "Preparar aulas, materiais e apoio pedagógico com critério.",
              },
            ].map((item) => (
              <article key={item.title} className="card-base bg-[var(--surface-soft)] shadow-none">
                <p className="eyebrow">{item.title}</p>
                <p className="mt-4 text-sm leading-6 text-[var(--muted)]">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section pt-4">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Em destaque"
            title="Algumas ferramentas úteis como ponto de partida, com trade-offs visíveis."
            description="Estas opções cobrem investigação, citações, leitura, escrita, ensino e mapeamento inicial de financiamento. Nenhuma delas substitui leitura, autoria, verificação de fontes ou julgamento académico."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Catálogo"
            title="Procure por tarefa, público ou categoria."
            description="A melhor ferramenta depende do tipo de apoio que precisa. Esta filtragem ajuda a comparar opções sem perder o enquadramento pedagógico e ético."
          />
          <div className="mt-10">
            <ToolsCatalogClient />
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Comparar antes de decidir"
            title="Nem toda a tarefa pede o mesmo tipo de ferramenta."
            description="Estas comparações rápidas ajudam a escolher melhor antes de abrir uma plataforma."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <ToolComparisonCard
              title="Assistente geral vs pesquisa orientada"
              description="Um assistente geral ajuda a começar; uma ferramenta orientada por literatura ajuda mais quando a pergunta já está mais definida."
              whenToChoose="Use um assistente geral para clarificar o problema; mude para pesquisa orientada quando precisar de pistas de literatura e claims verificáveis."
              watchFor="Não trate nenhuma das duas como revisão de literatura pronta."
              href="/toolkits/apoio-investigacao"
            />
            <ToolComparisonCard
              title="Revisão linguística vs autoria"
              description="Ferramentas de linguagem ajudam a clareza, mas não devem decidir argumento, evidência ou posição académica."
              whenToChoose="Escolha revisão linguística quando já existe rascunho autoral e o desafio é clareza, concisão ou segunda língua."
              watchFor="Se a ferramenta muda o sentido do texto, já não é só revisão."
              href="/toolkits/escrita-academica-ia"
            />
            <ToolComparisonCard
              title="Gestão de referências vs verificação"
              description="Organizar referências não é o mesmo que confirmar que elas existem, estão corretas e sustentam mesmo o que você quer afirmar."
              whenToChoose="Use um gestor para organizar e citar melhor; use verificação explícita antes de confiar na referência."
              watchFor="Metadados importados ou gerados também podem estar errados."
              href="/toolkits/verificacao-referencias-falsas"
            />
            <ToolComparisonCard
              title="Descoberta científica vs financiamento"
              description="Algumas plataformas ajudam a mapear literatura; outras também ajudam a perceber grants, prioridades e ecossistema de financiamento."
              whenToChoose="Use este tipo de ferramenta quando precisa posicionar tema, redes e oportunidades antes de uma proposta ou linha de investigação."
              watchFor="Nenhuma plataforma substitui leitura do edital, elegibilidade e desenho metodológico real."
              href="/toolkits/apoio-investigacao"
            />
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="card-base bg-[var(--ink)] text-white">
            <p className="eyebrow text-[#f6e7c6]">Lembrete ético</p>
            <h2 className="mt-4 max-w-3xl font-serif text-3xl md:text-4xl">
              Nzeru não promove uso automático de ferramentas. Promove escolha informada, uso delimitado e responsabilidade académica.
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-7 text-white/80">
              Se a ferramenta poupa tempo, mas reduz leitura, esconde autoria,
              enfraquece verificação ou expõe dados sensíveis, o problema não é
              apenas técnico. É pedagógico e institucional.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/integridade"
                className="button-inverse"
              >
                Rever princípios de integridade
              </Link>
              <Link
                href="/practice-lab"
                className="inline-flex rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white"
              >
                Praticar julgamento no Lab
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
