import type { Metadata } from "next";

import { HeroSection } from "@/components/hero-section";
import { PrincipleCard } from "@/components/principle-card";
import { SectionHeading } from "@/components/section-heading";
import { getPrinciples } from "@/data/principles";
import { getScenarios } from "@/data/scenarios";
import { getLocale } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Integrity",
};

const copy = {
  pt: {
    hero: {
      eyebrow: "Integridade e ética",
      title:
        "No Nzeru, autoria, transparência e verificação não são conteúdos laterais. São parte da prática.",
      description:
        "Esta página liga princípios, cenários académicos e orientação de semáforo para ajudar a distinguir apoio legítimo, uso duvidoso e uso inadequado.",
      actions: [
        { href: "/practice-lab", label: "Praticar no laboratório" },
        { href: "/toolkits", label: "Voltar a guias e ferramentas", tone: "secondary" as const },
      ],
      asideTitle: "Semáforo Nzeru",
      asideItems: [
        "Verde = apoio aceitável e proporcional",
        "Amarelo = requer cautela, revisão e, muitas vezes, disclosure",
        "Vermelho = compromete autoria, rigor, privacidade ou accountability",
      ],
    },
    principles: {
      eyebrow: "Princípios Nzeru",
      title: "Oito princípios para orientar uso responsável de IA no ensino superior.",
      description:
        "Eles ajudam a pensar não apenas o que é permitido, mas por que certas práticas fortalecem ou enfraquecem aprendizagem, autoria e confiança.",
      principleLabel: "Princípio",
      whyLabel: "Por que importa",
    },
    traffic: {
      eyebrow: "Verde / Amarelo / Vermelho",
      title: "Um guia simples para decidir com mais contexto e menos automatismo.",
      description:
        "O semáforo não substitui julgamento. Ele serve como linguagem comum para discutir risco e adequação.",
      green: "Apoio aceitável",
      yellow: "Uso com cautela",
      red: "Alto risco ou inadequado",
    },
    audiences: [
      {
        eyebrow: "Estudantes",
        title: "Apoiar aprendizagem sem terceirizar autoria.",
        body:
          "Em trabalhos de estudantes, a pergunta central não é apenas “usei IA ou não?”. É: a IA apoiou compreensão e revisão, ou substituiu análise, leitura e redação que a tarefa esperava desenvolver?",
      },
      {
        eyebrow: "Docentes",
        title: "Explicitar limites protege melhor do que proibir de forma vaga.",
        body:
          "Estudantes precisam saber o que conta como apoio aceitável, quando declarar uso de IA e quando a tarefa exige produção integralmente autoral.",
      },
      {
        eyebrow: "Pesquisadores",
        title: "Rigor, rastreabilidade e leitura continuam centrais.",
        body:
          "Em investigação, o maior risco não é apenas usar IA. É deixar que ela ocupe o lugar da leitura crítica, da verificação bibliográfica e da responsabilidade intelectual.",
      },
    ],
  },
  en: {
    hero: {
      eyebrow: "Integrity and ethics",
      title:
        "In Nzeru, authorship, transparency, and verification are not side topics. They are part of practice.",
      description:
        "This page connects principles, academic scenarios, and a traffic-light framework to help distinguish legitimate support, questionable use, and inappropriate use.",
      actions: [
        { href: "/practice-lab", label: "Practice in the lab" },
        { href: "/toolkits", label: "Back to toolkits", tone: "secondary" as const },
      ],
      asideTitle: "Nzeru traffic light",
      asideItems: [
        "Green = acceptable and proportionate support",
        "Yellow = requires caution, review, and often disclosure",
        "Red = compromises authorship, rigor, privacy, or accountability",
      ],
    },
    principles: {
      eyebrow: "Nzeru principles",
      title: "Eight principles for responsible AI use in higher education.",
      description:
        "They help people think not only about what is allowed, but why certain practices strengthen or weaken learning, authorship, and trust.",
      principleLabel: "Principle",
      whyLabel: "Why it matters",
    },
    traffic: {
      eyebrow: "Green / Yellow / Red",
      title: "A simple guide for deciding with more context and less automatic trust.",
      description:
        "The traffic light does not replace judgment. It provides a shared language for discussing risk and appropriateness.",
      green: "Acceptable support",
      yellow: "Use with caution",
      red: "High risk or inappropriate",
    },
    audiences: [
      {
        eyebrow: "Students",
        title: "Support learning without outsourcing authorship.",
        body:
          "In student work, the main question is not only “did I use AI or not?”. It is whether AI supported understanding and revision, or replaced the analysis, reading, and writing the task was supposed to develop.",
      },
      {
        eyebrow: "Teachers",
        title: "Explaining limits protects better than vague prohibition.",
        body:
          "Students need to know what counts as acceptable support, when AI use should be disclosed, and when the task expects fully authored work.",
      },
      {
        eyebrow: "Researchers",
        title: "Rigor, traceability, and reading remain central.",
        body:
          "In research, the main risk is not simply using AI. It is allowing AI to take the place of critical reading, bibliographic verification, and intellectual responsibility.",
      },
    ],
  },
} as const;

export default async function IntegridadePage() {
  const locale = await getLocale();
  const page = copy[locale];
  const principles = getPrinciples(locale);
  const scenarios = getScenarios(locale);
  const greenExamples = scenarios.filter((scenario) => scenario.assessment === "verde");
  const yellowExamples = scenarios.filter((scenario) => scenario.assessment === "amarelo");
  const redExamples = scenarios.filter((scenario) => scenario.assessment === "vermelho");

  return (
    <>
      <HeroSection
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        description={page.hero.description}
        actions={page.hero.actions}
        aside={
          <div>
            <p className="eyebrow">{page.hero.asideTitle}</p>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-[var(--muted)]">
              {page.hero.asideItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        }
      />

      <section className="page-section">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow={page.principles.eyebrow}
            title={page.principles.title}
            description={page.principles.description}
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {principles.map((principle, index) => (
              <PrincipleCard
                key={principle.slug}
                principle={principle}
                index={index + 1}
                labels={{
                  principle: page.principles.principleLabel,
                  whyItMatters: page.principles.whyLabel,
                }}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow={page.traffic.eyebrow}
            title={page.traffic.title}
            description={page.traffic.description}
          />
          <div className="mt-10 grid gap-6 xl:grid-cols-3">
            <article className="card-base border-[#93c2b3] bg-[#eef8f3] shadow-none">
              <p className="eyebrow">{locale === "pt" ? "Verde" : "Green"}</p>
              <h3 className="mt-4 font-serif text-3xl text-[var(--ink)]">{page.traffic.green}</h3>
              <ul className="mt-5 space-y-4 text-base leading-7 text-[var(--muted)]">
                {greenExamples.map((item) => (
                  <li key={item.id}>
                    <strong className="text-[var(--ink)]">{item.title}:</strong> {item.situation}
                  </li>
                ))}
              </ul>
            </article>
            <article className="card-base border-[#d6bf89] bg-[#faf2dc] shadow-none">
              <p className="eyebrow text-[var(--gold-strong)]">
                {locale === "pt" ? "Amarelo" : "Yellow"}
              </p>
              <h3 className="mt-4 font-serif text-3xl text-[var(--ink)]">{page.traffic.yellow}</h3>
              <ul className="mt-5 space-y-4 text-base leading-7 text-[var(--muted)]">
                {yellowExamples.map((item) => (
                  <li key={item.id}>
                    <strong className="text-[var(--ink)]">{item.title}:</strong> {item.situation}
                  </li>
                ))}
              </ul>
            </article>
            <article className="card-base border-[#d8a39d] bg-[#fae9e5] shadow-none">
              <p className="eyebrow text-[#8c4740]">{locale === "pt" ? "Vermelho" : "Red"}</p>
              <h3 className="mt-4 font-serif text-3xl text-[var(--ink)]">{page.traffic.red}</h3>
              <ul className="mt-5 space-y-4 text-base leading-7 text-[var(--muted)]">
                {redExamples.map((item) => (
                  <li key={item.id}>
                    <strong className="text-[var(--ink)]">{item.title}:</strong> {item.situation}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:px-8 lg:grid-cols-3">
          {page.audiences.map((item) => (
            <article key={item.eyebrow} className="card-base">
              <p className="eyebrow">{item.eyebrow}</p>
              <h3 className="mt-4 font-serif text-3xl text-[var(--ink)]">{item.title}</h3>
              <p className="mt-5 text-base leading-7 text-[var(--muted)]">{item.body}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
