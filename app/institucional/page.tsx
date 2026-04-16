import type { Metadata } from "next";

import { HeroSection } from "@/components/hero-section";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Institucional",
};

const readinessChecklist = [
  "Existe linguagem comum sobre uso aceitável, cauteloso e inadequado?",
  "Docentes e estudantes sabem quando declarar uso de IA?",
  "Há orientação simples sobre dados sensíveis e ferramentas externas?",
  "A instituição definiu áreas prioritárias de formação e apoio?",
  "Biblioteca, liderança e unidades pedagógicas estão alinhadas no essencial?",
];

const classroomStarter = [
  "Explique que IA deve apoiar aprendizagem, não contornar trabalho intelectual.",
  "Dê exemplos de uso permitido, uso com disclosure e uso não permitido.",
  "Inclua critérios de verificação e autoria em tarefas relevantes.",
];

const policyIdeas = [
  "Começar por princípios e exemplos práticos, não por linguagem excessivamente jurídica.",
  "Separar apoio à linguagem, apoio à estrutura e geração substantiva de conteúdo.",
  "Prever revisão periódica porque ferramentas e usos mudam rapidamente.",
];

const workshopStarter = [
  "Sessão 1: IA básica e limites no contexto académico",
  "Sessão 2: usos aceitáveis, disclosure e verificação",
  "Sessão 3: desenho de atividades, apoio e política local",
];

const adoptionRisks = [
  "Uso invisível sem critérios claros",
  "Aumento de desigualdades de acesso e literacia",
  "Confusão entre produtividade e aprendizagem real",
  "Dependência de plataformas sem avaliação de dados e governança",
];

const roadmap = [
  "30 dias: mapear práticas atuais e alinhar princípios base.",
  "60 dias: lançar orientação curta, workshop piloto e recursos de apoio.",
  "90 dias: avaliar feedback, rever linguagem e definir próximos pilotos.",
];

export default function InstitucionalPage() {
  return (
    <>
      <HeroSection
        eyebrow="Institutional starter kit"
        title="Para universidades e equipas académicas que precisam começar com clareza, não com ruído."
        description="Esta área reúne prontidão, orientação inicial, declaração de uso responsável, ideias de política, workshop starter pack, riscos e roadmap."
        actions={[
          { href: "/integridade", label: "Ver framework de integridade" },
          { href: "/biblioteca", label: "Abrir biblioteca de recursos", tone: "secondary" },
        ]}
        aside={
          <div>
            <p className="eyebrow">Institutional focus</p>
            <p className="mt-5 text-sm leading-7 text-[var(--muted)]">
              O tom aqui é prático e não legalista: apoiar capacidade institucional, clareza e coordenação.
            </p>
          </div>
        }
      />

      <section className="page-section">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Readiness"
            title="Antes de escalar ferramentas, alinhe pessoas, princípios e apoio."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="card-base">
              <h2 className="font-serif text-3xl text-[var(--ink)]">AI readiness checklist</h2>
              <ul className="mt-6 space-y-3 text-base leading-7 text-[var(--muted)]">
                {readinessChecklist.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article className="card-base">
              <h2 className="font-serif text-3xl text-[var(--ink)]">Classroom guidance starter</h2>
              <ul className="mt-6 space-y-3 text-base leading-7 text-[var(--muted)]">
                {classroomStarter.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:px-8 lg:grid-cols-3">
          <article className="card-base bg-[var(--surface-soft)] shadow-none">
            <p className="eyebrow">Sample AI use statement</p>
            <p className="mt-5 font-serif text-3xl text-[var(--ink)]">
              A adoção de IA deve ser guiada por aprendizagem, transparência, verificação, proteção de dados e responsabilidade humana final.
            </p>
          </article>
          <article className="card-base">
            <h3 className="font-serif text-3xl text-[var(--ink)]">Policy starter ideas</h3>
            <ul className="mt-6 space-y-3 text-base leading-7 text-[var(--muted)]">
              {policyIdeas.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className="card-base">
            <h3 className="font-serif text-3xl text-[var(--ink)]">Workshop starter pack</h3>
            <ul className="mt-6 space-y-3 text-base leading-7 text-[var(--muted)]">
              {workshopStarter.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="page-section">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:px-8 lg:grid-cols-2">
          <article className="card-base">
            <h3 className="font-serif text-3xl text-[var(--ink)]">Adoption risks</h3>
            <ul className="mt-6 space-y-3 text-base leading-7 text-[var(--muted)]">
              {adoptionRisks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className="card-base">
            <h3 className="font-serif text-3xl text-[var(--ink)]">Implementation roadmap</h3>
            <ul className="mt-6 space-y-3 text-base leading-7 text-[var(--muted)]">
              {roadmap.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>
    </>
  );
}
