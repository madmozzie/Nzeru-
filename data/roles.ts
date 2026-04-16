import type { Locale } from "@/lib/i18n";
import type { Role } from "@/lib/types";

const rolesByLocale: Record<Locale, Role[]> = {
  pt: [
    {
      id: "estudante",
      label: "Estudante",
      title: "Aprender com mais estrutura sem terceirizar o pensamento",
      description:
        "Para quem quer estudar melhor, organizar trabalho académico e usar IA como apoio à compreensão, não como substituto do esforço intelectual.",
      primaryNeeds: [
        "Explicar conceitos difíceis em linguagem clara",
        "Organizar estudo, leitura e escrita",
        "Receber apoio de revisão sem perder autoria",
      ],
      keyRisks: [
        "Entregar texto gerado sem compreensão",
        "Usar referências inventadas ou não verificadas",
        "Esconder o uso de IA quando a tarefa exige transparência",
      ],
    },
    {
      id: "docente",
      label: "Docente",
      title: "Ensinar com critérios claros e apoio prático",
      description:
        "Para docentes que querem preparar aulas, atividades e orientações sem confundir eficiência com julgamento pedagógico.",
      primaryNeeds: [
        "Ganhar tempo na preparação de aulas",
        "Criar exemplos e perguntas de discussão",
        "Explicitar usos aceitáveis de IA aos estudantes",
      ],
      keyRisks: [
        "Terceirizar decisões pedagógicas centrais",
        "Aplicar regras vagas ou inconsistentes",
        "Usar materiais de estudantes em ferramentas externas sem proteção adequada",
      ],
    },
    {
      id: "pesquisador",
      label: "Pesquisador",
      title: "Acelerar etapas sem comprometer rigor",
      description:
        "Para quem precisa explorar perguntas, organizar literatura e rever escrita mantendo método, verificação e responsabilidade intelectual.",
      primaryNeeds: [
        "Estruturar perguntas de investigação",
        "Abrir pistas de literatura",
        "Refinar clareza e estrutura de texto",
      ],
      keyRisks: [
        "Aceitar sínteses superficiais como suficientes",
        "Citar fontes não conferidas",
        "Diluir autoria e accountability",
      ],
    },
    {
      id: "instituicao",
      label: "Instituição",
      title: "Começar com prontidão, não só com ferramentas",
      description:
        "Para equipas académicas que precisam de princípios, orientação e linguagem comum antes de escalar adoção de IA.",
      primaryNeeds: [
        "Alinhar linguagem sobre uso responsável",
        "Criar recursos e orientação inicial",
        "Identificar riscos e prioridades institucionais",
      ],
      keyRisks: [
        "Publicar políticas vagas ou punitivas",
        "Comprar soluções sem preparação humana",
        "Separar formação, integridade e governança em silos",
      ],
    },
  ],
  en: [
    {
      id: "estudante",
      label: "Student",
      title: "Learn with more structure without outsourcing your thinking",
      description:
        "For people who want to study better, organise academic work, and use AI to support understanding rather than replace intellectual effort.",
      primaryNeeds: [
        "Explain difficult concepts in clear language",
        "Organise study, reading, and writing",
        "Get revision support without losing authorship",
      ],
      keyRisks: [
        "Submitting generated text without understanding it",
        "Using fabricated or unchecked references",
        "Hiding AI use when transparency is expected",
      ],
    },
    {
      id: "docente",
      label: "Teacher / Lecturer",
      title: "Teach with clear criteria and practical support",
      description:
        "For teachers who want to prepare classes, activities, and guidance without confusing efficiency with pedagogical judgment.",
      primaryNeeds: [
        "Save time in class preparation",
        "Create examples and discussion prompts",
        "Explain acceptable AI use to students",
      ],
      keyRisks: [
        "Outsourcing core pedagogical decisions",
        "Applying vague or inconsistent rules",
        "Using student material in external tools without proper protection",
      ],
    },
    {
      id: "pesquisador",
      label: "Researcher",
      title: "Speed up steps without weakening rigor",
      description:
        "For people who need to explore questions, organise literature, and refine writing while preserving method, verification, and intellectual responsibility.",
      primaryNeeds: [
        "Structure research questions",
        "Open up literature leads",
        "Improve clarity and text structure",
      ],
      keyRisks: [
        "Accepting shallow summaries as sufficient",
        "Citing unchecked sources",
        "Blurring authorship and accountability",
      ],
    },
    {
      id: "instituicao",
      label: "Institution",
      title: "Start with readiness, not just tools",
      description:
        "For academic teams that need principles, guidance, and a shared language before scaling AI adoption.",
      primaryNeeds: [
        "Align language around responsible use",
        "Create resources and starter guidance",
        "Identify institutional risks and priorities",
      ],
      keyRisks: [
        "Publishing vague or punitive policies",
        "Buying solutions without human preparation",
        "Separating training, integrity, and governance into silos",
      ],
    },
  ],
};

export function getRoles(locale: Locale) {
  return rolesByLocale[locale];
}

export const roles = rolesByLocale.pt;
