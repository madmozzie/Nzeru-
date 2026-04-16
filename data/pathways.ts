import type { Locale } from "@/lib/i18n";
import type { Pathway } from "@/lib/types";

const pathwaysByLocale: Record<Locale, Pathway[]> = {
  pt: [
    {
      slug: "estudante",
      role: "Estudante",
      summary:
        "Um percurso para compreender o básico, estudar com mais critério e evitar dependência indevida de respostas prontas.",
      useCases: [
        "Criar planos de estudo",
        "Rever clareza e estrutura de rascunhos",
        "Gerar perguntas de autoavaliação",
        "Entender limites da IA generativa",
      ],
      risks: [
        "Delegar análise e escrita central",
        "Usar referências falsas",
        "Confundir apoio à aprendizagem com substituição da aprendizagem",
      ],
      suggestedToolkitSlugs: [
        "fundamentos-ia",
        "prompting-melhor",
        "escrita-academica-ia",
        "verificacao-referencias-falsas",
      ],
      learningSequence: [
        "Comece por Fundamentos da IA",
        "Aprenda a fazer pedidos mais claros",
        "Use IA para melhorar escrita sem perder autoria",
        "Termine com verificação e referências",
      ],
    },
    {
      slug: "docente",
      role: "Docente",
      summary:
        "Um percurso para preparar aulas, explicar regras de uso e proteger aprendizagem e integridade na sala de aula.",
      useCases: [
        "Estruturar planos de aula",
        "Criar exemplos e atividades",
        "Definir critérios de uso aceitável de IA",
        "Rever riscos de dados e disclosure",
      ],
      risks: [
        "Regras pouco claras para estudantes",
        "Automatizar demais o julgamento pedagógico",
        "Usar IA sem pensar em privacidade e accountability",
      ],
      suggestedToolkitSlugs: [
        "fundamentos-ia",
        "integridade-autoria",
        "verificacao-referencias-falsas",
      ],
      learningSequence: [
        "Alinhe conceitos e limites de IA",
        "Defina usos aceitáveis na disciplina",
        "Traga exemplos de disclosure e autoria",
        "Inclua verificação em materiais e atividades",
      ],
    },
    {
      slug: "pesquisador",
      role: "Pesquisador",
      summary:
        "Um percurso para usar IA em exploração e revisão sem enfraquecer método, leitura e rastreabilidade.",
      useCases: [
        "Abrir perguntas de investigação",
        "Mapear literatura",
        "Apoiar revisão textual",
        "Criar checklists de validação",
      ],
      risks: [
        "Aceitar sínteses sem leitura",
        "Usar citações não confirmadas",
        "Confundir suporte técnico com autoria intelectual",
      ],
      suggestedToolkitSlugs: [
        "fundamentos-ia",
        "apoio-investigacao",
        "escrita-academica-ia",
        "verificacao-referencias-falsas",
      ],
      learningSequence: [
        "Comece pelo básico e pelos limites",
        "Use IA para exploração, não validação",
        "Reforce escrita e autoria",
        "Feche com verificação sistemática",
      ],
    },
    {
      slug: "instituicao",
      role: "Instituição",
      summary:
        "Um percurso para criar prontidão, linguagem comum e apoio coordenado antes de escalar adoção institucional de IA.",
      useCases: [
        "Criar orientação inicial",
        "Estruturar workshops",
        "Definir princípios e exemplos",
        "Mapear riscos e prioridades",
      ],
      risks: [
        "Começar pela ferramenta, não pela prontidão",
        "Publicar políticas abstratas e pouco úteis",
        "Separar integridade, dados e formação",
      ],
      suggestedToolkitSlugs: [
        "fundamentos-ia",
        "integridade-autoria",
        "verificacao-referencias-falsas",
      ],
      learningSequence: [
        "Mapeie usos e lacunas atuais",
        "Alinhe princípios e linguagem comum",
        "Crie orientação prática e recursos",
        "Revise riscos, dados e accountability",
      ],
    },
  ],
  en: [
    {
      slug: "estudante",
      role: "Student",
      summary:
        "A pathway for understanding the basics, studying with more judgment, and avoiding unhealthy dependence on ready-made answers.",
      useCases: [
        "Create study plans",
        "Review the clarity and structure of drafts",
        "Generate self-check questions",
        "Understand the limits of generative AI",
      ],
      risks: [
        "Delegating core analysis and writing",
        "Using false references",
        "Confusing learning support with learning replacement",
      ],
      suggestedToolkitSlugs: [
        "fundamentos-ia",
        "prompting-melhor",
        "escrita-academica-ia",
        "verificacao-referencias-falsas",
      ],
      learningSequence: [
        "Start with AI Fundamentals",
        "Learn to write clearer prompts",
        "Use AI to improve writing without losing authorship",
        "Finish with verification and references",
      ],
    },
    {
      slug: "docente",
      role: "Teacher / Lecturer",
      summary:
        "A pathway for preparing classes, setting clear boundaries, and protecting learning and integrity in the classroom.",
      useCases: [
        "Structure lesson plans",
        "Create examples and activities",
        "Define acceptable AI use",
        "Review data and disclosure risks",
      ],
      risks: [
        "Unclear rules for students",
        "Over-automating pedagogical judgment",
        "Using AI without thinking about privacy and accountability",
      ],
      suggestedToolkitSlugs: [
        "fundamentos-ia",
        "integridade-autoria",
        "verificacao-referencias-falsas",
      ],
      learningSequence: [
        "Align concepts and limits of AI",
        "Define acceptable uses in the course",
        "Bring in examples of disclosure and authorship",
        "Include verification in materials and activities",
      ],
    },
    {
      slug: "pesquisador",
      role: "Researcher",
      summary:
        "A pathway for using AI in exploration and review without weakening method, reading, or traceability.",
      useCases: [
        "Open up research questions",
        "Map the literature",
        "Support text revision",
        "Create validation checklists",
      ],
      risks: [
        "Accepting summaries without reading",
        "Using unverified citations",
        "Confusing technical assistance with intellectual authorship",
      ],
      suggestedToolkitSlugs: [
        "fundamentos-ia",
        "apoio-investigacao",
        "escrita-academica-ia",
        "verificacao-referencias-falsas",
      ],
      learningSequence: [
        "Start with the basics and the limits",
        "Use AI for exploration, not validation",
        "Strengthen writing and authorship",
        "Close with systematic verification",
      ],
    },
    {
      slug: "instituicao",
      role: "Institution",
      summary:
        "A pathway for building readiness, a shared language, and coordinated support before scaling institutional AI adoption.",
      useCases: [
        "Create starter guidance",
        "Structure workshops",
        "Define principles and examples",
        "Map risks and priorities",
      ],
      risks: [
        "Starting with the tool instead of readiness",
        "Publishing abstract and unhelpful policies",
        "Separating integrity, data, and training",
      ],
      suggestedToolkitSlugs: [
        "fundamentos-ia",
        "integridade-autoria",
        "verificacao-referencias-falsas",
      ],
      learningSequence: [
        "Map current uses and gaps",
        "Align principles and a shared language",
        "Create practical guidance and resources",
        "Review risks, data, and accountability",
      ],
    },
  ],
};

export function getPathways(locale: Locale) {
  return pathwaysByLocale[locale];
}

export const pathways = pathwaysByLocale.pt;
