import type { Locale } from "@/lib/i18n";
import type { LabExercise } from "@/lib/types";

const labExercisesByLocale: Record<Locale, LabExercise[]> = {
  pt: [
    {
      id: "prompt-improvement",
      title: "Melhorar um prompt académico",
      goal:
        "Mostrar como um pedido vago pode ser transformado em instrução mais útil, específica e verificável.",
      originalPrompt: "Escreve um texto sobre uso de IA na universidade.",
      improvedPrompt:
        "Ajuda-me a criar um plano de 5 pontos para um texto introdutório sobre uso responsável de IA na universidade. O público é uma turma de primeiro ano. Inclui conceitos essenciais, um risco por ponto e duas perguntas de reflexão para discussão em aula.",
      improvements: [
        "Define o público e o contexto",
        "Especifica o formato desejado",
        "Pede elementos críticos, não apenas texto genérico",
        "Mantém a IA como apoio à estrutura, não substituto da tarefa final",
      ],
      reflection:
        "Um bom prompt não serve para esconder trabalho; serve para tornar o apoio mais claro, delimitado e útil.",
    },
    {
      id: "use-case-sorter",
      title: "Aceitável, questionável ou inaceitável?",
      goal:
        "Treinar a distinção entre apoio útil, uso ambíguo e uso inadequado em situações académicas reais.",
      items: [
        {
          id: "sort-1",
          prompt:
            "Um estudante usa IA para transformar os seus apontamentos em perguntas de revisão antes do exame.",
          answer: "aceitavel",
          feedback:
            "É geralmente aceitável porque apoia estudo e recuperação ativa sem substituir a compreensão.",
        },
        {
          id: "sort-2",
          prompt:
            "Uma docente usa IA para gerar um primeiro rascunho de instruções de trabalho e depois adapta critérios e exemplos ao contexto da disciplina.",
          answer: "aceitavel",
          feedback:
            "É um bom uso de apoio ao planeamento, desde que o alinhamento pedagógico continue sob decisão humana.",
        },
        {
          id: "sort-3",
          prompt:
            "Um pesquisador usa IA para resumir artigos e escreve a revisão de literatura sem abrir as fontes originais.",
          answer: "inaceitavel",
          feedback:
            "Aqui a IA deixa de ser apoio e passa a substituir uma parte central do trabalho de investigação.",
        },
        {
          id: "sort-4",
          prompt:
            "Um estudante usa IA para traduzir o seu rascunho para inglês e faz apenas uma revisão rápida antes de submeter.",
          answer: "questionavel",
          feedback:
            "Pode ser útil como apoio, mas exige revisão atenta de sentido, terminologia e adequação ao contexto académico.",
        },
        {
          id: "sort-5",
          prompt:
            "Uma docente cola trabalhos de estudantes num assistente externo para obter feedback automático sem informar a turma.",
          answer: "inaceitavel",
          feedback:
            "Há problema de privacidade, accountability e transparência de uso de dados.",
        },
      ],
      reflection:
        "Nem todo uso com IA é igual. O ponto central é perceber o que continua sob aprendizagem, autoria e responsabilidade humana.",
    },
    {
      id: "reference-check",
      title: "Detetar referências suspeitas",
      goal:
        "Ajudar a reconhecer sinais de alerta em referências e citações geradas automaticamente.",
      items: [
        {
          id: "ref-1",
          reference:
            "Santos, L. (2024). Responsible AI in Higher Education. Journal of Digital Learning, 18(2), 44-61.",
          status: "verificar",
          explanation:
            "A referência parece plausível, mas ainda precisa de conferência em base, DOI e texto original.",
        },
        {
          id: "ref-2",
          reference:
            "Maphosa, T. (2023). The Complete Ethics of All AI Systems. Global Journal of Universal Intelligence, 99(99), 1-999.",
          status: "suspeita",
          explanation:
            "Título grandioso, periódico genérico e metadados improváveis são sinais clássicos de referência suspeita.",
        },
        {
          id: "ref-3",
          reference:
            "UNESCO. (2023). Guia para IA generativa na educação e na pesquisa.",
          status: "verificar",
          explanation:
            "Pode ser real e relevante, mas ainda requer abertura da fonte e confirmação do documento correto.",
        },
      ],
      reflection:
        "Uma referência convincente não é automaticamente uma referência real. Verificação bibliográfica continua indispensável.",
    },
    {
      id: "verification-checklist",
      title: "Checklist de verificação de saídas",
      goal:
        "Criar um hábito explícito de checagem antes de confiar em saídas com fatos, referências ou interpretações.",
      items: [
        "Confirmei se a fonte ou citação realmente existe",
        "Abri a fonte original em vez de confiar apenas no resumo",
        "Verifiquei se a afirmação usada corresponde ao texto da fonte",
        "Conferi autor, título, ano e contexto",
        "Marquei dúvidas, limites ou pontos ainda incertos",
      ],
      reflection:
        "Verificar não é uma etapa opcional. É parte do trabalho responsável quando a IA entra no processo.",
    },
    {
      id: "scenario-decisions",
      title: "Cartas de decisão",
      goal:
        "Mostrar como decisões práticas mudam conforme autoria, contexto, dados e risco académico.",
      items: [
        {
          id: "decision-1",
          title: "Apoio à escrita",
          prompt:
            "Você já tem um ensaio escrito e quer ajuda para clareza, estrutura e revisão linguística.",
          answer:
            "Em geral, é um uso aceitável se a análise e o argumento já forem seus e se você rever criticamente cada alteração.",
        },
        {
          id: "decision-2",
          title: "Preparação de aula",
          prompt:
            "Quer gerar uma sequência de aula com objetivos, atividade curta e duas perguntas de debate.",
          answer:
            "É um bom uso de apoio docente, desde que a adequação pedagógica, os exemplos e os critérios permaneçam sob revisão humana.",
        },
        {
          id: "decision-3",
          title: "Lista de referências",
          prompt:
            "Precisa fechar um relatório hoje e quer que a IA gere rapidamente as referências finais.",
          answer:
            "É um uso de alto risco. A IA pode sugerir pistas, mas não deve produzir a lista final sem conferência direta das fontes.",
        },
      ],
      reflection:
        "Boas decisões com IA dependem menos da ferramenta em si e mais de clareza sobre propósito, limites e responsabilidade.",
    },
  ],
  en: [
    {
      id: "prompt-improvement",
      title: "Improve an academic prompt",
      goal:
        "Show how a vague request can become a more useful, specific, and verifiable instruction.",
      originalPrompt: "Write a text about AI use in universities.",
      improvedPrompt:
        "Help me create a 5-point plan for an introductory text about responsible AI use in universities. The audience is a first-year class. Include essential concepts, one risk per point, and two reflection questions for class discussion.",
      improvements: [
        "Defines the audience and the context",
        "Specifies the desired format",
        "Asks for critical elements instead of generic text",
        "Keeps AI as support for structure, not a substitute for the final task",
      ],
      reflection:
        "A good prompt is not for hiding work. It is for making the support clearer, more bounded, and more useful.",
    },
    {
      id: "use-case-sorter",
      title: "Acceptable, questionable, or inappropriate?",
      goal:
        "Practice distinguishing helpful support, ambiguous use, and inappropriate use in realistic academic situations.",
      items: [
        {
          id: "sort-1",
          prompt:
            "A student uses AI to turn their notes into revision questions before an exam.",
          answer: "aceitavel",
          feedback:
            "This is generally acceptable because it supports study and active recall without replacing understanding.",
        },
        {
          id: "sort-2",
          prompt:
            "A teacher uses AI to generate a first draft of assignment instructions and then adapts the criteria and examples to the course context.",
          answer: "aceitavel",
          feedback:
            "This is a good planning support use, as long as pedagogical alignment remains under human judgment.",
        },
        {
          id: "sort-3",
          prompt:
            "A researcher uses AI to summarise articles and writes the literature review without opening the original sources.",
          answer: "inaceitavel",
          feedback:
            "Here AI stops being support and starts replacing a central part of research work.",
        },
        {
          id: "sort-4",
          prompt:
            "A student uses AI to translate a draft into English and only does a quick review before submitting.",
          answer: "questionavel",
          feedback:
            "It may help, but it still requires careful review of meaning, terminology, and academic fit.",
        },
        {
          id: "sort-5",
          prompt:
            "A teacher pastes student assignments into an external assistant to get automatic feedback without informing the class.",
          answer: "inaceitavel",
          feedback:
            "This raises privacy, accountability, and data transparency problems.",
        },
      ],
      reflection:
        "Not every use of AI is the same. The key question is what still remains under learning, authorship, and human responsibility.",
    },
    {
      id: "reference-check",
      title: "Spot suspicious references",
      goal:
        "Help users recognise warning signs in automatically generated references and citations.",
      items: [
        {
          id: "ref-1",
          reference:
            "Santos, L. (2024). Responsible AI in Higher Education. Journal of Digital Learning, 18(2), 44-61.",
          status: "verificar",
          explanation:
            "The reference looks plausible, but it still needs to be checked in a database, DOI record, and original text.",
        },
        {
          id: "ref-2",
          reference:
            "Maphosa, T. (2023). The Complete Ethics of All AI Systems. Global Journal of Universal Intelligence, 99(99), 1-999.",
          status: "suspeita",
          explanation:
            "An overblown title, a generic journal, and improbable metadata are classic warning signs of a suspicious reference.",
        },
        {
          id: "ref-3",
          reference:
            "UNESCO. (2023). Guidance for Generative AI in Education and Research.",
          status: "verificar",
          explanation:
            "It may be real and relevant, but it still requires opening the source and confirming the exact document.",
        },
      ],
      reflection:
        "A convincing reference is not automatically a real one. Bibliographic verification remains essential.",
    },
    {
      id: "verification-checklist",
      title: "Output verification checklist",
      goal:
        "Build an explicit habit of checking claims, references, and interpretations before trusting them.",
      items: [
        "I confirmed that the source or citation actually exists",
        "I opened the original source instead of trusting only the summary",
        "I checked that the claim matches what the source actually says",
        "I reviewed author, title, year, and context",
        "I marked uncertainties, limits, or still-open questions",
      ],
      reflection:
        "Verification is not optional. It is part of responsible work whenever AI enters the process.",
    },
    {
      id: "scenario-decisions",
      title: "Decision cards",
      goal:
        "Show how practical decisions shift depending on authorship, context, data, and academic risk.",
      items: [
        {
          id: "decision-1",
          title: "Writing support",
          prompt:
            "You already have an essay draft and want help with clarity, structure, and language revision.",
          answer:
            "This is generally acceptable if the analysis and argument are already yours and you critically review every change.",
        },
        {
          id: "decision-2",
          title: "Class preparation",
          prompt:
            "You want to generate a lesson sequence with goals, a short activity, and two debate questions.",
          answer:
            "This is a good teaching support use, provided pedagogical fit, examples, and criteria remain under human review.",
        },
        {
          id: "decision-3",
          title: "Reference list",
          prompt:
            "You need to finish a report today and want AI to generate the final references quickly.",
          answer:
            "This is high risk. AI may suggest leads, but it should not produce the final list without direct source verification.",
        },
      ],
      reflection:
        "Good decisions with AI depend less on the tool itself and more on clarity about purpose, limits, and responsibility.",
    },
  ],
};

export function getLabExercises(locale: Locale) {
  return labExercisesByLocale[locale];
}

export const labExercises = labExercisesByLocale.pt;
