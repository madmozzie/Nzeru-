import Link from "next/link";

import { HeroSection } from "@/components/hero-section";
import { PrincipleCard } from "@/components/principle-card";
import { ProgressFlow } from "@/components/progress-flow";
import { RoleCard } from "@/components/role-card";
import { SectionHeading } from "@/components/section-heading";
import { ToolkitCard } from "@/components/toolkit-card";
import { getPrinciples } from "@/data/principles";
import { getRoles } from "@/data/roles";
import { toolkits } from "@/data/toolkits";
import { getLocale } from "@/lib/i18n";

const homeCopy = {
  pt: {
    orientation: {
      eyebrow: "Orientação inicial",
      title: "Uma única entrada para perceber o essencial antes de avançar.",
      description:
        "Aqui juntamos o melhor de Início e Começar: o que IA é, o que IA generativa faz, onde ajuda, onde falha e como entrar no resto do Nzeru com mais confiança.",
      whatIsAI: "IA é um conjunto de técnicas para reconhecer padrões, gerar previsões e produzir respostas com base em dados. O importante aqui não é decorar jargão, mas perceber como estas ferramentas funcionam e porque não equivalem a entendimento humano.",
      whatIsGenAI:
        "IA generativa produz texto, imagem, áudio ou código a partir de padrões aprendidos. Pode ajudar a rascunhar, reorganizar ou resumir, mas também pode inventar informação com grande fluidez.",
      strengths: [
        "Explicar conceitos em níveis diferentes de complexidade",
        "Gerar estruturas iniciais, listas e quadros comparativos",
        "Apoiar revisão linguística e organização",
      ],
      weaknesses: [
        "Inventar fatos, referências e autores",
        "Responder com confiança mesmo quando está errada",
        "Produzir sínteses superficiais e pouco contextualizadas",
      ],
    },
    flow: [
      {
        title: "Aprender",
        description:
          "Criar base comum sobre o que IA é, o que IA generativa faz e por que os limites importam.",
      },
      {
        title: "Usar",
        description:
          "Aplicar IA para estudar, escrever, ensinar e investigar com mais estrutura e intenção.",
      },
      {
        title: "Verificar",
        description:
          "Conferir fatos, referências, interpretações e riscos antes de confiar ou citar.",
      },
      {
        title: "Governar",
        description:
          "Transformar princípios em orientação prática, disclosure claro e decisões institucionais mais maduras.",
      },
    ],
    goals: [
      {
        title: "Entender o básico de IA",
        description:
          "Para quem quer começar sem jargão desnecessário e sem promessas exageradas.",
        href: "/#orientacao",
      },
      {
        title: "Usar IA com mais critério",
        description:
          "Para estruturar estudo, escrita, preparação de aula e investigação com mais clareza.",
        href: "/toolkits",
      },
      {
        title: "Verificar saídas e referências",
        description:
          "Para reduzir erro, citação falsa e confiança indevida em respostas automatizadas.",
        href: "/integridade",
      },
      {
        title: "Abrir guias e ferramentas",
        description:
          "Para entrar numa única página com guias, ferramentas e materiais úteis sem se perder em demasiadas secções.",
        href: "/toolkits",
      },
    ],
    hero: {
      eyebrow: "Plataforma aberta para o mundo académico",
      title:
        "Nzeru é um toolkit académico de IA para aprender melhor, usar com critério e proteger integridade.",
      description:
        "Foi pensado para estudantes, docentes, pesquisadores e instituições que precisam de explicação clara, métodos práticos e orientação responsável sobre IA no ensino superior.",
      actions: [
        { href: "/#orientacao", label: "Começar agora" },
        { href: "/toolkits", label: "Abrir guias e ferramentas", tone: "secondary" as const },
      ],
      asideTitle: "O que você pode fazer aqui",
      asideHeadline:
        "Entender IA, usá-la bem, verificar saídas e criar decisões mais responsáveis.",
      asideItems: [
        "Aprender o básico sem hype e sem medo",
        "Usar IA com mais estrutura em escrita, ensino e investigação",
        "Treinar verificação, autoria e disclosure",
        "Encontrar guias, ferramentas e materiais num fluxo mais simples",
      ],
    },
    whatIs: {
      eyebrow: "O que é o Nzeru",
      title:
        "Parte orientação inicial, parte biblioteca prática, parte guia de integridade.",
      body:
        "Nzeru não trata IA como moda nem como ameaça abstrata. Trata-a como uma realidade que já afeta escrita, estudo, ensino, investigação e governança académica. Por isso, aprendizagem e integridade aparecem juntas desde o início.",
      promiseEyebrow: "Promessa principal",
      promiseTitle: "Aprender IA, usá-la bem e saber quando desconfiar dela.",
      promiseBody:
        "O objetivo não é acelerar tudo a qualquer custo. É ajudar as pessoas a fazer melhor o trabalho que continua a exigir julgamento humano.",
    },
    roles: {
      eyebrow: "Quem o Nzeru ajuda",
      title:
        "Cada público chega com necessidades diferentes, mas todos precisam de clareza, contexto e responsabilidade.",
      description:
        "O mesmo sistema atende estudantes, docentes, pesquisadores e instituições sem perder coerência de linguagem.",
      needsLabel: "Precisa de:",
    },
    goalsSection: {
      eyebrow: "Como começar",
      title: "Entre pelo problema que você precisa resolver agora.",
      description:
        "A plataforma foi organizada para deixar claro o próximo passo, não para empilhar páginas sem orientação.",
    },
    toolkitsSection: {
      eyebrow: "Guias em destaque",
      title:
        "Guias práticos para começar e ferramentas para aplicar sem complicar.",
      description:
        "A ideia é simples: primeiro abra um guia, depois escolha a ferramenta certa e só depois aprofunde recursos adicionais.",
      openLabel: "Abrir guia",
      featuredLabel: "Essencial",
    },
    principlesSection: {
      eyebrow: "Por que integridade aparece junto com literacia",
      title:
        "Porque usar IA sem critérios de autoria, verificação e transparência não melhora o trabalho académico.",
      description:
        "Os princípios do Nzeru não são uma página isolada de ética; são a base para decidir o que é apoio útil e o que começa a comprometer aprendizagem e confiança.",
      principleLabel: "Princípio",
      whyLabel: "Por que importa",
    },
    flowSection: {
      eyebrow: "Lógica da plataforma",
      title:
        "Aprender → Usar → Verificar → Governar organiza o percurso de forma intencional.",
      description:
        "Primeiro vem o entendimento. Depois o uso prático. Em seguida, a verificação. Por fim, a capacidade de transformar tudo isso em orientação mais madura.",
    },
    cta: {
      eyebrow: "Comece pelo caminho mais simples",
      title: "Se você está em dúvida, comece por “Começar”.",
      body:
        "É a melhor porta de entrada para criar vocabulário comum, perceber limites reais da IA e entender como navegar o restante da plataforma.",
      primary: "Abrir orientação inicial",
      secondary: "Ir para o Laboratório",
    },
  },
  en: {
    orientation: {
      eyebrow: "Starter orientation",
      title: "A single entry point for understanding the essentials before moving on.",
      description:
        "This section merges the strongest parts of Home and Start Here: what AI is, what generative AI does, where it helps, where it fails, and how to continue through Nzeru with more confidence.",
      whatIsAI:
        "AI is a set of techniques for recognising patterns, generating predictions, and producing responses based on data. The goal here is not memorising jargon, but understanding how these tools operate and why they are not the same as human understanding.",
      whatIsGenAI:
        "Generative AI produces text, image, audio, or code from learned patterns. It can help with drafting, reorganising, or summarising, but it can also invent information with striking fluency.",
      strengths: [
        "Explain concepts at different levels of complexity",
        "Generate early structures, lists, and comparison tables",
        "Support language revision and organisation",
      ],
      weaknesses: [
        "Invent facts, references, and authors",
        "Answer confidently even when wrong",
        "Produce shallow and poorly contextualised summaries",
      ],
    },
    flow: [
      {
        title: "Learn",
        description:
          "Build a shared foundation on what AI is, what generative AI does, and why its limits matter.",
      },
      {
        title: "Use",
        description:
          "Apply AI to study, write, teach, and research with more structure and intention.",
      },
      {
        title: "Verify",
        description:
          "Check facts, references, interpretations, and risks before you trust or cite anything.",
      },
      {
        title: "Govern",
        description:
          "Turn principles into practical guidance, clear disclosure, and more mature institutional decisions.",
      },
    ],
    goals: [
      {
        title: "Understand the basics of AI",
        description:
          "For people who want to begin without unnecessary jargon or exaggerated promises.",
        href: "/#orientation",
      },
      {
        title: "Use AI with better judgment",
        description:
          "To structure study, writing, class preparation, and research more clearly.",
        href: "/toolkits",
      },
      {
        title: "Verify outputs and references",
        description:
          "To reduce error, false citation, and misplaced confidence in automated answers.",
        href: "/integridade",
      },
      {
        title: "Choose tools and resources",
        description:
          "To understand the difference between a platform, a reusable support material, and a guided learning workflow.",
        href: "/ferramentas",
      },
    ],
    hero: {
      eyebrow: "An open platform for academia",
      title:
        "Nzeru is an academic AI toolkit for learning clearly, using AI with judgment, and protecting integrity.",
      description:
        "It was designed for students, teachers, researchers, and institutions that need clear explanation, practical methods, and responsible guidance on AI in higher education.",
      actions: [
        { href: "/#orientation", label: "Start now" },
        { href: "/toolkits", label: "Explore toolkits", tone: "secondary" as const },
      ],
      asideTitle: "What you can do here",
      asideHeadline:
        "Understand AI, use it well, verify outputs, and make more responsible decisions.",
      asideItems: [
        "Learn the basics without hype or fear",
        "Use AI more structurally in writing, teaching, and research",
        "Practice verification, authorship, and disclosure",
        "Distinguish toolkits, tools, and support resources",
      ],
    },
    whatIs: {
      eyebrow: "What Nzeru is",
      title:
        "Part orientation page, part practical library, part integrity guide.",
      body:
        "Nzeru does not treat AI as a trend or as an abstract threat. It treats AI as a reality that already affects writing, study, teaching, research, and academic governance. That is why learning and integrity appear together from the start.",
      promiseEyebrow: "Main promise",
      promiseTitle: "Learn AI, use it well, and know when to question it.",
      promiseBody:
        "The goal is not to speed everything up at any cost. It is to help people do better work in areas that still require human judgment.",
    },
    roles: {
      eyebrow: "Who Nzeru helps",
      title:
        "Each audience arrives with different needs, but all of them need clarity, context, and responsibility.",
      description:
        "The same system serves students, teachers, researchers, and institutions without losing coherence of language.",
      needsLabel: "Needs:",
    },
    goalsSection: {
      eyebrow: "How to start",
      title: "Enter through the problem you need to solve right now.",
      description:
        "The platform is organised to make the next step clear, not to pile up pages without direction.",
    },
    toolkitsSection: {
      eyebrow: "Featured toolkits",
      title:
        "Six learning cores for people who want more than a polished landing page.",
      description:
        "The toolkits combine explanation, method, scenario, ethical checkpoint, self-check, and links to related resources and tools.",
      openLabel: "Open toolkit",
      featuredLabel: "Essential",
    },
    principlesSection: {
      eyebrow: "Why integrity appears alongside literacy",
      title:
        "Because using AI without authorship, verification, and transparency does not improve academic work.",
      description:
        "Nzeru principles are not a separate ethics page. They are the basis for deciding what counts as useful support and what begins to compromise learning and trust.",
      principleLabel: "Principle",
      whyLabel: "Why it matters",
    },
    flowSection: {
      eyebrow: "Platform logic",
      title:
        "Learn → Use → Verify → Govern gives the platform an intentional progression.",
      description:
        "First comes understanding. Then practical use. Next comes verification. Finally, the ability to turn all of that into more mature guidance.",
    },
    cta: {
      eyebrow: "Start with the simplest route",
      title: "If you are unsure, start with “Start Here”.",
      body:
        "It is the best entry point for building shared vocabulary, understanding real AI limits, and learning how to navigate the rest of the platform.",
      primary: "Open orientation",
      secondary: "Go to the Practice Lab",
    },
  },
} as const;

export default async function HomePage() {
  const locale = await getLocale();
  const copy = homeCopy[locale];
  const principles = getPrinciples(locale);
  const roles = getRoles(locale);
  const featuredToolkits = toolkits.filter((toolkit) => toolkit.featured).slice(0, 4);

  return (
    <>
      <HeroSection
        eyebrow={copy.hero.eyebrow}
        title={copy.hero.title}
        description={copy.hero.description}
        actions={copy.hero.actions}
        aside={
          <div>
            <p className="eyebrow">{copy.hero.asideTitle}</p>
            <h2 className="mt-4 font-serif text-3xl text-[var(--ink)]">
              {copy.hero.asideHeadline}
            </h2>
            <ul className="mt-6 space-y-3 text-sm leading-7 text-[var(--muted)]">
              {copy.hero.asideItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        }
      />

      <section className="page-section">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <article className="card-base">
              <p className="eyebrow">{copy.whatIs.eyebrow}</p>
              <h2 className="mt-4 font-serif text-4xl text-[var(--ink)]">
                {copy.whatIs.title}
              </h2>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-[var(--muted)]">
                {copy.whatIs.body}
              </p>
            </article>
            <article className="card-base bg-[var(--surface-soft)] shadow-none">
              <p className="eyebrow">{copy.whatIs.promiseEyebrow}</p>
              <p className="mt-4 font-serif text-3xl text-[var(--ink)]">
                {copy.whatIs.promiseTitle}
              </p>
              <p className="mt-4 text-base leading-7 text-[var(--muted)]">
                {copy.whatIs.promiseBody}
              </p>
            </article>
          </div>
        </div>
      </section>

      <section
        id={locale === "pt" ? "orientacao" : "orientation"}
        className="page-section"
      >
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow={copy.orientation.eyebrow}
            title={copy.orientation.title}
            description={copy.orientation.description}
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="card-base">
              <p className="eyebrow">{locale === "pt" ? "O que é IA" : "What is AI"}</p>
              <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
                {copy.orientation.whatIsAI}
              </p>
            </article>
            <article className="card-base">
              <p className="eyebrow">
                {locale === "pt" ? "O que é IA generativa" : "What is generative AI"}
              </p>
              <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
                {copy.orientation.whatIsGenAI}
              </p>
            </article>
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <article className="card-base">
              <h3 className="font-serif text-3xl text-[var(--ink)]">
                {locale === "pt" ? "Onde ajuda" : "Where it helps"}
              </h3>
              <ul className="mt-6 space-y-3 text-base leading-7 text-[var(--muted)]">
                {copy.orientation.strengths.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article className="card-base">
              <h3 className="font-serif text-3xl text-[var(--ink)]">
                {locale === "pt" ? "Onde falha" : "Where it fails"}
              </h3>
              <ul className="mt-6 space-y-3 text-base leading-7 text-[var(--muted)]">
                {copy.orientation.weaknesses.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[var(--gold-strong)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow={copy.roles.eyebrow}
            title={copy.roles.title}
            description={copy.roles.description}
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {roles.map((role) => (
              <RoleCard key={role.id} role={role} needsLabel={copy.roles.needsLabel} />
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow={copy.goalsSection.eyebrow}
            title={copy.goalsSection.title}
            description={copy.goalsSection.description}
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {copy.goals.map((goal, index) => (
              <Link
                key={`${goal.href}-${index}`}
                href={goal.href}
                className="card-base transition hover:-translate-y-1"
              >
                <h3 className="font-serif text-2xl text-[var(--ink)]">{goal.title}</h3>
                <p className="mt-4 text-base leading-7 text-[var(--muted)]">
                  {goal.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow={copy.toolkitsSection.eyebrow}
            title={copy.toolkitsSection.title}
            description={copy.toolkitsSection.description}
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featuredToolkits.map((toolkit) => (
              <ToolkitCard
                key={toolkit.slug}
                toolkit={toolkit}
                locale={locale}
                openLabel={copy.toolkitsSection.openLabel}
                featuredLabel={
                  toolkit.slug === "verificacao-referencias-falsas"
                    ? copy.toolkitsSection.featuredLabel
                    : undefined
                }
              />
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow={copy.principlesSection.eyebrow}
            title={copy.principlesSection.title}
            description={copy.principlesSection.description}
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {principles.map((principle, index) => (
              <PrincipleCard
                key={principle.slug}
                principle={principle}
                index={index + 1}
                labels={{
                  principle: copy.principlesSection.principleLabel,
                  whyItMatters: copy.principlesSection.whyLabel,
                }}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow={copy.flowSection.eyebrow}
            title={copy.flowSection.title}
            description={copy.flowSection.description}
          />
          <div className="mt-10">
            <ProgressFlow items={copy.flow} />
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="mx-auto max-w-7xl px-5 pb-10 md:px-8">
          <div className="rounded-[2.2rem] border border-[var(--line)] bg-[var(--ink)] p-8 text-white shadow-[var(--shadow-soft)] md:p-12">
            <p className="eyebrow text-[#f6e7c6]">{copy.cta.eyebrow}</p>
            <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <h2 className="font-serif text-4xl md:text-5xl">{copy.cta.title}</h2>
                <p className="mt-5 text-lg leading-8 text-white/80">{copy.cta.body}</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href={locale === "pt" ? "/#orientacao" : "/#orientation"} className="button-inverse">
                  {copy.cta.primary}
                </Link>
                <Link href="/practice-lab" className="button-ghost-on-dark">
                  {copy.cta.secondary}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
