export type RoleId =
  | "estudante"
  | "docente"
  | "pesquisador"
  | "instituicao";

export type ToolkitCategory =
  | "fundamentos-ia"
  | "prompting"
  | "escrita-academica"
  | "apoio-investigacao"
  | "integridade-autoria"
  | "verificacao"
  | "apoio-ensino"
  | "prontidao-institucional";

export type ToolkitLevel = "Inicial" | "Intermédio" | "Institucional";

export type Toolkit = {
  slug: string;
  title: string;
  intro: string;
  shortDescription: string;
  audience: RoleId[];
  category: ToolkitCategory;
  level: ToolkitLevel;
  featured?: boolean;
  whoItIsFor: string[];
  whenItHelps: string[];
  whenNotToRelyOnIt: string[];
  methodSteps: string[];
  commonMistakes: string[];
  ethicalCheckpoint: string;
  scenario: {
    title: string;
    context: string;
    response: string;
  };
  selfCheckId: string;
  relatedResourceSlug: string;
  relatedToolSlug: string;
  nextToolkitSlug: string;
};

export type QuizItem = {
  id: string;
  question: string;
  options: Array<{
    label: string;
    explanation: string;
    correct: boolean;
  }>;
};

export type ResourceCategory =
  | "guias"
  | "checklists"
  | "templates"
  | "glossarios"
  | "leituras"
  | "slides"
  | "quick-starts";

export type ResourceType =
  | "Guia"
  | "Checklist"
  | "Template"
  | "Glossário"
  | "Leitura"
  | "Slides"
  | "Folha rápida";

export type Resource = {
  slug: string;
  title: string;
  description: string;
  category: ResourceCategory;
  type: ResourceType;
  audience: RoleId[];
  format: string;
  estimatedTime: string;
  whenToUse: string;
  relatedToolkitSlug: string;
  relatedToolSlug?: string;
  actionLabel: string;
  tags: string[];
  featured?: boolean;
};

export type CuratedReferenceTheme =
  | "fundamentos-literacia"
  | "uso-academico"
  | "integridade-autoria"
  | "etica-risco-governacao"
  | "regulacao-politicas"
  | "mocambique-africa-lusofonia";

export type CuratedReferenceLevel = "Iniciante" | "Intermédio" | "Avançado";

export type CuratedReferenceGeoTag =
  | "Global"
  | "África"
  | "Moçambique"
  | "Lusófono";

export type CuratedReferenceStatus =
  | "Pronto para usar"
  | "Precisa de adaptação"
  | "Revisão manual recomendada";

export type CuratedReference = {
  slug: string;
  title: string;
  type: string;
  language: string;
  url: string;
  institution: string;
  year: string;
  summary: string;
  usefulness: string;
  level: CuratedReferenceLevel;
  theme: CuratedReferenceTheme;
  geoTag: CuratedReferenceGeoTag;
  status: CuratedReferenceStatus;
  audience: RoleId[];
  tags: string[];
  relatedToolkitSlug?: string;
};

export type ToolAudience = RoleId;

export type ToolUseCase =
  | "brainstorm"
  | "outline"
  | "rewrite"
  | "summarise"
  | "translate"
  | "explain-concepts"
  | "prepare-classes"
  | "structure-research"
  | "find-funding"
  | "verify-claims"
  | "improve-language";

export type ToolRiskLevel = "Baixo" | "Médio" | "Elevado";

export type ToolCategory =
  | "apoio-escrita"
  | "apoio-investigacao"
  | "leitura-sintese"
  | "linguagem-traducao"
  | "estudo-produtividade"
  | "citacao-verificacao"
  | "apresentacao-ensino";

export type Tool = {
  slug: string;
  title: string;
  description: string;
  category: ToolCategory;
  audiences: ToolAudience[];
  tasks: ToolUseCase[];
  riskLevel: ToolRiskLevel;
  featured?: boolean;
  whatItIs: string;
  usefulFor: string[];
  whoItMayHelp: string[];
  goodAcademicUseCases: string[];
  poorUseCases: string[];
  strengths: string[];
  limitations: string[];
  integrityCheckpoint: string;
  privacyCaution: string;
  workflow: string[];
  alternativeSlugs: string[];
  relatedToolkitSlug: string;
  relatedResourceSlug: string;
};

export type Principle = {
  slug: string;
  title: string;
  description: string;
  whyItMatters: string;
};

export type Role = {
  id: RoleId;
  label: string;
  title: string;
  description: string;
  primaryNeeds: string[];
  keyRisks: string[];
};

export type Pathway = {
  slug: RoleId;
  role: string;
  summary: string;
  useCases: string[];
  risks: string[];
  suggestedToolkitSlugs: string[];
  learningSequence: string[];
};

export type Scenario = {
  id: string;
  audience: RoleId;
  title: string;
  situation: string;
  assessment: "verde" | "amarelo" | "vermelho";
  why: string;
};

export type LabExercise =
  | {
      id: "prompt-improvement";
      title: string;
      goal: string;
      originalPrompt: string;
      improvedPrompt: string;
      improvements: string[];
      reflection: string;
    }
  | {
      id: "use-case-sorter";
      title: string;
      goal: string;
      items: Array<{
        id: string;
        prompt: string;
        answer: "aceitavel" | "questionavel" | "inaceitavel";
        feedback: string;
      }>;
      reflection: string;
    }
  | {
      id: "reference-check";
      title: string;
      goal: string;
      items: Array<{
        id: string;
        reference: string;
        status: "verificar" | "suspeita";
        explanation: string;
      }>;
      reflection: string;
    }
  | {
      id: "verification-checklist";
      title: string;
      goal: string;
      items: string[];
      reflection: string;
    }
  | {
      id: "scenario-decisions";
      title: string;
      goal: string;
      items: Array<{
        id: string;
        title: string;
        prompt: string;
        answer: string;
      }>;
      reflection: string;
    };
