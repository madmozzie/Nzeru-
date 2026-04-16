import type { Locale } from "@/lib/i18n";
import type { Principle } from "@/lib/types";

const principlesByLocale: Record<Locale, Principle[]> = {
  pt: [
    {
      slug: "julgamento-humano-primeiro",
      title: "Julgamento humano primeiro",
      description:
        "A IA pode apoiar tarefas, mas não substitui interpretação, contexto nem responsabilidade.",
      whyItMatters:
        "No trabalho académico, a decisão final continua a depender de pessoas que precisam justificar, verificar e responder pelo que produzem.",
    },
    {
      slug: "apoiar-aprendizagem",
      title: "Usar IA para apoiar aprendizagem, não para contorná-la",
      description:
        "A função da IA deve ser ampliar compreensão e prática, não evitar o esforço intelectual central da tarefa.",
      whyItMatters:
        "Quando a ferramenta passa a substituir leitura, raciocínio ou autoria, ela enfraquece a própria finalidade educativa.",
    },
    {
      slug: "transparencia-uso",
      title: "Ser transparente sobre o uso de IA",
      description:
        "Quando a IA influencia de forma relevante um processo, isso deve ser dito com clareza e proporção.",
      whyItMatters:
        "Transparência ajuda a preservar confiança, autoria clara e consistência entre expectativas e práticas.",
    },
    {
      slug: "verificar-antes-confiar",
      title: "Verificar antes de confiar",
      description:
        "Fatos, referências, dados e interpretações precisam ser conferidos em fontes reais.",
      whyItMatters:
        "Fluidez textual pode esconder erro grave. Verificação é parte do trabalho responsável, não um detalhe opcional.",
    },
    {
      slug: "proteger-dados-dignidade",
      title: "Proteger dados e dignidade",
      description:
        "Privacidade, sensibilidade contextual e respeito pelas pessoas devem orientar qualquer uso.",
      whyItMatters:
        "Ferramentas podem expor dados pessoais, contextos vulneráveis e materiais que não deveriam ser enviados para plataformas externas.",
    },
    {
      slug: "observar-vies-exclusao",
      title: "Observar viés e exclusão",
      description:
        "Sistemas de IA podem reproduzir desigualdades e simplificações problemáticas.",
      whyItMatters:
        "Uso responsável exige atenção aos grupos que podem ser mal representados, silenciados ou tratados de forma injusta.",
    },
    {
      slug: "manter-autoria-clara",
      title: "Manter autoria clara",
      description:
        "Apoio à linguagem, estrutura ou organização não deve apagar quem pensou, interpretou e sustentou o trabalho.",
      whyItMatters:
        "Em educação e investigação, autoria não é apenas crédito: é também responsabilidade intelectual.",
    },
    {
      slug: "accountability-resultados",
      title: "Responder pelos resultados",
      description:
        "Quem usa IA continua responsável por erros, omissões, decisões e consequências.",
      whyItMatters:
        "Delegar tarefas a uma ferramenta não transfere accountability para a ferramenta.",
    },
  ],
  en: [
    {
      slug: "julgamento-humano-primeiro",
      title: "Human judgment first",
      description:
        "AI can support tasks, but it does not replace interpretation, context, or responsibility.",
      whyItMatters:
        "In academic work, final decisions still depend on people who must justify, verify, and answer for what they produce.",
    },
    {
      slug: "apoiar-aprendizagem",
      title: "Use AI to support learning, not bypass it",
      description:
        "AI should expand understanding and practice, not remove the core intellectual effort of the task.",
      whyItMatters:
        "When the tool starts replacing reading, reasoning, or authorship, it weakens the educational purpose itself.",
    },
    {
      slug: "transparencia-uso",
      title: "Be transparent about AI use",
      description:
        "When AI meaningfully shapes a process, that influence should be disclosed clearly and proportionately.",
      whyItMatters:
        "Transparency helps preserve trust, clear authorship, and consistency between expectations and practice.",
    },
    {
      slug: "verificar-antes-confiar",
      title: "Verify before you trust",
      description:
        "Facts, references, data, and interpretations need to be checked against real sources.",
      whyItMatters:
        "Fluent writing can hide serious error. Verification is part of responsible work, not an optional extra.",
    },
    {
      slug: "proteger-dados-dignidade",
      title: "Protect data and dignity",
      description:
        "Privacy, contextual sensitivity, and respect for people should guide every use case.",
      whyItMatters:
        "Tools can expose personal data, vulnerable contexts, and materials that should never be sent to external platforms.",
    },
    {
      slug: "observar-vies-exclusao",
      title: "Watch for bias and exclusion",
      description:
        "AI systems can reproduce inequality and problematic simplifications.",
      whyItMatters:
        "Responsible use requires attention to groups that may be misrepresented, excluded, or treated unfairly.",
    },
    {
      slug: "manter-autoria-clara",
      title: "Keep authorship clear",
      description:
        "Support with language, structure, or organisation should not erase who did the thinking, interpretation, and argument.",
      whyItMatters:
        "In education and research, authorship is not only credit. It is also intellectual responsibility.",
    },
    {
      slug: "accountability-resultados",
      title: "Stay accountable for outcomes",
      description:
        "Anyone using AI remains responsible for errors, omissions, decisions, and consequences.",
      whyItMatters:
        "Delegating tasks to a tool does not transfer accountability to that tool.",
    },
  ],
};

export function getPrinciples(locale: Locale) {
  return principlesByLocale[locale];
}

export const principles = principlesByLocale.pt;
