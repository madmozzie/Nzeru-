import type { Metadata } from "next";
import Link from "next/link";

import { HeroSection } from "@/components/hero-section";
import { LabProgressNav } from "@/components/lab-progress-nav";
import { PromptImprovementExercise } from "@/components/prompt-improvement-exercise";
import { ReferenceCheckExercise } from "@/components/reference-check-exercise";
import { ScenarioDecisionCard } from "@/components/scenario-decision-card";
import { SectionHeading } from "@/components/section-heading";
import { UseCaseSorter } from "@/components/use-case-sorter";
import { VerificationChecklist } from "@/components/verification-checklist";
import { getLabExercises } from "@/data/lab-exercises";
import { getLocale } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Laboratório",
};

const modules = {
  pt: [
    {
      id: "ler-compreender-textos",
      title: "Ler e compreender textos",
      objective: "Usar IA para apoiar leitura sem substituir contacto com a fonte.",
      whenToUse: "Quando há textos longos, difíceis ou em grande volume.",
      example:
        "Pedir um mapa de ideias ou perguntas orientadoras antes da leitura detalhada.",
      mainRisk: "Confiar no resumo sem abrir o texto original.",
      goodPractice: "Usar IA para orientar leitura, não para substituir leitura.",
      nextStepPrimary: { href: "/biblioteca", label: "Abrir checklist de leitura" },
      nextStepSecondary: {
        href: "/ferramentas/notebooklm",
        label: "Abrir ferramenta relacionada",
      },
    },
    {
      id: "resumir-sem-perder-entendimento",
      title: "Resumir sem perder entendimento",
      objective: "Usar IA para estruturar sínteses mantendo compreensão própria.",
      whenToUse: "Depois de leitura inicial ou para organizar notas.",
      example:
        "Transformar apontamentos em resumo comparativo ou perguntas de revisão.",
      mainRisk: "Trocar compreensão por compressão automática.",
      goodPractice:
        "Confirmar sempre se o resumo corresponde ao texto-fonte.",
      nextStepPrimary: { href: "/biblioteca", label: "Abrir checklist de verificação" },
      nextStepSecondary: { href: "/biblioteca", label: "Abrir folha rápida" },
    },
    {
      id: "preparar-aulas-materiais",
      title: "Preparar aulas e materiais",
      objective: "Usar IA como apoio na preparação pedagógica.",
      whenToUse:
        "Na criação de planos de aula, perguntas de debate, exemplos e sequências.",
      example:
        "Gerar uma sequência de aula com objetivos, atividade curta e perguntas de discussão.",
      mainRisk: "Aceitar sugestões genéricas sem adequação pedagógica.",
      goodPractice:
        "Manter objetivos, critérios e adequação disciplinar sob revisão humana.",
      nextStepPrimary: { href: "/toolkits/apoio-ensino", label: "Abrir guia docente" },
      nextStepSecondary: { href: "/biblioteca", label: "Abrir template de atividade" },
    },
    {
      id: "apoiar-escrita-academica",
      title: "Apoiar escrita académica",
      objective:
        "Usar IA para estruturar, clarificar e rever escrita sem delegar autoria.",
      whenToUse:
        "Na fase de planeamento, reformulação, clareza e revisão.",
      example:
        "Pedir um plano de secções, melhorar coesão ou testar clareza de um parágrafo.",
      mainRisk:
        "Deixar a IA escrever o conteúdo central em vez do autor.",
      goodPractice:
        "Usar IA para apoio à forma e estrutura, não para substituir pensamento.",
      nextStepPrimary: { href: "/toolkits/escrita-academica-ia", label: "Abrir guia" },
      nextStepSecondary: { href: "/biblioteca", label: "Abrir template de disclosure" },
    },
    {
      id: "traduzir-rever-linguagem",
      title: "Traduzir e rever linguagem",
      objective:
        "Usar IA para tradução e revisão linguística com mais segurança.",
      whenToUse:
        "Ao passar de PT para EN ou rever clareza de linguagem.",
      example:
        "Traduzir um rascunho e depois rever conceitos, termos e fidelidade ao original.",
      mainRisk:
        "Submeter texto traduzido automaticamente sem revisão real.",
      goodPractice:
        "Verificar sentido, termos técnicos, tom e precisão disciplinar.",
      nextStepPrimary: { href: "/biblioteca", label: "Abrir folha rápida de tradução" },
      nextStepSecondary: { href: "/ferramentas", label: "Abrir ferramenta relacionada" },
    },
    {
      id: "verificar-referencias-factos",
      title: "Verificar referências e factos",
      objective:
        "Criar hábito de conferência antes de confiar em saídas da IA.",
      whenToUse:
        "Sempre que houver referências, dados, autores, DOI, datas ou afirmações factuais.",
      example:
        "Conferir se uma referência existe em fonte real e se a afirmação corresponde ao texto original.",
      mainRisk:
        "Aceitar referências plausíveis mas falsas.",
      goodPractice:
        "Abrir a fonte original, confirmar metadados e comparar com a saída da IA.",
      nextStepPrimary: { href: "/biblioteca", label: "Abrir checklist" },
      nextStepSecondary: {
        href: "/toolkits/verificacao-referencias-falsas",
        label: "Abrir guia de referências falsas",
      },
    },
    {
      id: "decisoes-responsaveis-ia",
      title: "Tomar decisões responsáveis com IA",
      objective:
        "Avaliar se um uso é aceitável, questionável ou inadequado.",
      whenToUse:
        "Sempre que houver dúvida sobre autoria, integridade, dados ou contexto.",
      example:
        "Decidir se usar IA para feedback, tradução, resumo, preparação de aula ou revisão é apropriado naquele caso.",
      mainRisk:
        "Normalizar dependência excessiva ou uso sem transparência.",
      goodPractice:
        "Pensar em propósito, limites, dados, responsabilidade e impacto na aprendizagem.",
      nextStepPrimary: { href: "/integridade", label: "Ver integridade" },
      nextStepSecondary: { href: "#scenario-decisions", label: "Abrir cartas de decisão" },
    },
  ],
  en: [
    {
      id: "reading-understanding-texts",
      title: "Read and understand texts",
      objective: "Use AI to support reading without replacing contact with the source.",
      whenToUse: "When texts are long, difficult, or numerous.",
      example: "Ask for an idea map or guiding questions before detailed reading.",
      mainRisk: "Trusting the summary without opening the original text.",
      goodPractice: "Use AI to guide reading, not to replace reading.",
      nextStepPrimary: { href: "/biblioteca", label: "Open reading checklist" },
      nextStepSecondary: { href: "/ferramentas/notebooklm", label: "Open related tool" },
    },
    {
      id: "summarise-without-losing-understanding",
      title: "Summarise without losing understanding",
      objective: "Use AI to structure summaries while keeping your own understanding.",
      whenToUse: "After initial reading or to organise notes.",
      example: "Turn notes into a comparative summary or revision questions.",
      mainRisk: "Replacing understanding with automatic compression.",
      goodPractice: "Always confirm whether the summary matches the source text.",
      nextStepPrimary: { href: "/biblioteca", label: "Open verification checklist" },
      nextStepSecondary: { href: "/biblioteca", label: "Open quick sheet" },
    },
    {
      id: "prepare-classes-materials",
      title: "Prepare classes and materials",
      objective: "Use AI as support in pedagogical preparation.",
      whenToUse: "When creating lesson plans, discussion prompts, examples, and sequences.",
      example:
        "Generate a class sequence with objectives, a short activity, and discussion questions.",
      mainRisk: "Accepting generic suggestions without pedagogical fit.",
      goodPractice: "Keep goals, criteria, and disciplinary fit under human review.",
      nextStepPrimary: { href: "/toolkits/apoio-ensino", label: "Open teaching guide" },
      nextStepSecondary: { href: "/biblioteca", label: "Open activity template" },
    },
    {
      id: "support-academic-writing",
      title: "Support academic writing",
      objective: "Use AI to structure, clarify, and revise writing without delegating authorship.",
      whenToUse: "In planning, reformulation, clarity, and revision stages.",
      example: "Ask for a section plan, improve cohesion, or test a paragraph's clarity.",
      mainRisk: "Letting AI write the core content instead of the author.",
      goodPractice: "Use AI to support form and structure, not to replace thinking.",
      nextStepPrimary: { href: "/toolkits/escrita-academica-ia", label: "Open guide" },
      nextStepSecondary: { href: "/biblioteca", label: "Open disclosure template" },
    },
    {
      id: "translate-review-language",
      title: "Translate and review language",
      objective: "Use AI for translation and language revision more safely.",
      whenToUse: "When moving from PT to EN or reviewing clarity of language.",
      example:
        "Translate a draft and then review concepts, terms, and fidelity to the original.",
      mainRisk: "Submitting automatically translated text without real review.",
      goodPractice: "Check meaning, technical terms, tone, and disciplinary precision.",
      nextStepPrimary: { href: "/biblioteca", label: "Open translation quick sheet" },
      nextStepSecondary: { href: "/ferramentas", label: "Open related tool" },
    },
    {
      id: "verify-references-facts",
      title: "Verify references and facts",
      objective: "Build a checking habit before trusting AI outputs.",
      whenToUse:
        "Whenever there are references, data, authors, DOIs, dates, or factual claims.",
      example:
        "Check whether a reference exists in a real source and whether the claim matches the original text.",
      mainRisk: "Accepting plausible but false references.",
      goodPractice:
        "Open the original source, confirm metadata, and compare it with the AI output.",
      nextStepPrimary: { href: "/biblioteca", label: "Open checklist" },
      nextStepSecondary: {
        href: "/toolkits/verificacao-referencias-falsas",
        label: "Open false references guide",
      },
    },
    {
      id: "responsible-ai-decisions",
      title: "Make responsible decisions with AI",
      objective: "Assess whether a use is acceptable, questionable, or inappropriate.",
      whenToUse:
        "Whenever there is doubt about authorship, integrity, data, or context.",
      example:
        "Decide whether using AI for feedback, translation, summary, lesson prep, or revision is appropriate in that case.",
      mainRisk: "Normalising overreliance or use without transparency.",
      goodPractice:
        "Think about purpose, limits, data, responsibility, and impact on learning.",
      nextStepPrimary: { href: "/integridade", label: "View integrity" },
      nextStepSecondary: { href: "#scenario-decisions", label: "Open decision cards" },
    },
  ],
} as const;

const copy = {
  pt: {
    hero: {
      eyebrow: "Laboratório",
      title:
        "Curso prático para usar IA no trabalho académico com mais critério, clareza e responsabilidade.",
      description:
        "Este laboratório mostra como integrar IA em tarefas reais do ensino superior sem substituir julgamento humano, autoria ou verificação. Em vez de exercícios soltos, organiza o uso de IA em fluxos normais de trabalho: ler, resumir, preparar aulas, apoiar escrita, traduzir, verificar referências e decidir com mais critério.",
      actions: [
        { href: "/toolkits", label: "Ver guias e ferramentas" },
        { href: "/integridade", label: "Ver integridade", tone: "secondary" as const },
        { href: "#modulos", label: "Explorar módulos", tone: "secondary" as const },
      ],
      asideTitle: "Como usar esta página",
      asideItems: [
        "Primeiro veja o fluxo completo do trabalho académico.",
        "Depois abra o módulo mais próximo da sua tarefa atual.",
        "Use a prática aplicada como apoio, não como ponto de partida.",
        "Feche sempre com verificação e integridade.",
      ],
    },
    section: {
      eyebrow: "Módulos do laboratório",
      title: "Primeiro veja o fluxo de trabalho. Depois entre no módulo certo.",
      description:
        "O laboratório foi reorganizado como um curso prático para tarefas normais do ensino superior. Cada módulo mostra quando a IA ajuda, onde pode falhar e qual deve ser o próximo passo.",
    },
    support: {
      eyebrow: "Prática aplicada",
      title: "Atividades curtas para testar decisões, rever riscos e consolidar boas práticas.",
      description:
        "Estes blocos continuam úteis, mas agora servem como apoio aos módulos do laboratório. Use-os para aprofundar um ponto específico depois de escolher o fluxo de trabalho mais relevante.",
    },
    labels: {
      objective: "Objetivo:",
      whenToUse: "Quando usar:",
      example: "Exemplo de uso:",
      mainRisk: "Risco principal:",
      goodPractice: "Boa prática:",
      pageMessage:
        "Mensagem da página: primeiro compreenda o fluxo, depois escolha o módulo, use materiais de apoio quando precisar e termine com verificação e integridade.",
    },
  },
  en: {
    hero: {
      eyebrow: "Lab",
      title:
        "Practical course for using AI in academic work with more judgment, clarity, and responsibility.",
      description:
        "This lab shows how to integrate AI into real higher-education tasks without replacing human judgment, authorship, or verification. Instead of isolated exercises, it organises AI use around normal workflows: reading, summarising, preparing classes, supporting writing, translating, checking references, and making better decisions.",
      actions: [
        { href: "/toolkits", label: "View guides and tools" },
        { href: "/integridade", label: "View integrity", tone: "secondary" as const },
        { href: "#modules", label: "Explore modules", tone: "secondary" as const },
      ],
      asideTitle: "How to use this page",
      asideItems: [
        "First, look at the full academic workflow.",
        "Then open the module closest to your current task.",
        "Use applied practice as support, not as the starting point.",
        "Always finish with verification and integrity.",
      ],
    },
    section: {
      eyebrow: "Lab modules",
      title: "First see the workflow. Then enter the right module.",
      description:
        "The lab is now structured as a practical course for normal higher-education tasks. Each module shows when AI helps, where it can fail, and what the next step should be.",
    },
    support: {
      eyebrow: "Applied practice",
      title: "Short activities to test decisions, revisit risks, and strengthen good practice.",
      description:
        "These blocks are still useful, but now they support the lab modules. Use them to deepen one specific point after choosing the workflow that matters most.",
    },
    labels: {
      objective: "Goal:",
      whenToUse: "When to use:",
      example: "Example:",
      mainRisk: "Main risk:",
      goodPractice: "Good practice:",
      pageMessage:
        "Page message: first understand the workflow, then choose the module, use support materials when needed, and finish with verification and integrity.",
    },
  },
} as const;

export default async function PracticeLabPage() {
  const locale = await getLocale();
  const page = copy[locale];
  const courseModules = modules[locale];
  const labExercises = getLabExercises(locale);
  const promptExercise = labExercises.find((item) => item.id === "prompt-improvement");
  const sorterExercise = labExercises.find((item) => item.id === "use-case-sorter");
  const referenceExercise = labExercises.find((item) => item.id === "reference-check");
  const checklistExercise = labExercises.find((item) => item.id === "verification-checklist");
  const decisionsExercise = labExercises.find((item) => item.id === "scenario-decisions");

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
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:px-8 lg:grid-cols-[260px_minmax(0,1fr)]">
          <LabProgressNav
            items={[
              ...courseModules.map((module) => ({
                id: module.id,
                title: module.title,
              })),
              ...labExercises.map((exercise) => ({
                id: exercise.id,
                title: exercise.title,
              })),
            ]}
          />

          <div>
            <SectionHeading
              eyebrow={page.section.eyebrow}
              title={page.section.title}
              description={page.section.description}
            />

            <div className="mt-8 rounded-[28px] border border-[var(--line)] bg-[var(--paper-muted)] p-5 md:p-6">
              <p className="text-sm leading-7 text-[var(--muted)]">{page.labels.pageMessage}</p>
            </div>

            <div
              id={locale === "pt" ? "modulos" : "modules"}
              className="mt-10 grid gap-6 md:grid-cols-2"
            >
              {courseModules.map((module) => (
                <article key={module.id} id={module.id} className="card-base scroll-mt-28">
                  <h2 className="font-serif text-2xl text-[var(--ink)]">{module.title}</h2>

                  <div className="mt-5 space-y-4 text-sm leading-7 text-[var(--muted)]">
                    <p>
                      <strong className="text-[var(--ink)]">{page.labels.objective}</strong>{" "}
                      {module.objective}
                    </p>
                    <p>
                      <strong className="text-[var(--ink)]">{page.labels.whenToUse}</strong>{" "}
                      {module.whenToUse}
                    </p>
                    <p>
                      <strong className="text-[var(--ink)]">{page.labels.example}</strong>{" "}
                      {module.example}
                    </p>
                    <p>
                      <strong className="text-[var(--ink)]">{page.labels.mainRisk}</strong>{" "}
                      {module.mainRisk}
                    </p>
                    <p>
                      <strong className="text-[var(--ink)]">{page.labels.goodPractice}</strong>{" "}
                      {module.goodPractice}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link href={module.nextStepPrimary.href} className="button-primary">
                      {module.nextStepPrimary.label}
                    </Link>
                    <Link href={module.nextStepSecondary.href} className="button-secondary">
                      {module.nextStepSecondary.label}
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-16">
              <SectionHeading
                eyebrow={page.support.eyebrow}
                title={page.support.title}
                description={page.support.description}
              />
            </div>

            <div className="mt-10 space-y-8">
              {promptExercise ? (
                <div id="prompt-improvement" className="scroll-mt-28">
                  <PromptImprovementExercise exercise={promptExercise} />
                </div>
              ) : null}
              {sorterExercise ? (
                <div id="use-case-sorter" className="scroll-mt-28">
                  <UseCaseSorter exercise={sorterExercise} />
                </div>
              ) : null}
              {referenceExercise ? (
                <div id="reference-check" className="scroll-mt-28">
                  <ReferenceCheckExercise exercise={referenceExercise} />
                </div>
              ) : null}
              {checklistExercise ? (
                <div id="verification-checklist" className="scroll-mt-28">
                  <VerificationChecklist exercise={checklistExercise} />
                </div>
              ) : null}
              {decisionsExercise ? (
                <div id="scenario-decisions" className="scroll-mt-28">
                  <ScenarioDecisionCard exercise={decisionsExercise} />
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
