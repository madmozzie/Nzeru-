import type { Locale } from "@/lib/i18n";
import type { QuizItem } from "@/lib/types";

const quizItemsByLocale: Record<Locale, QuizItem[]> = {
  pt: [
    {
      id: "fundamentos-ia",
      question: "Qual frase descreve melhor o papel da IA no contexto académico?",
      options: [
        {
          label:
            "A IA pode apoiar tarefas, mas continua a exigir contexto, verificação e responsabilidade humana.",
          explanation:
            "Correto. Em Nzeru, a IA é uma ferramenta de apoio, não uma fonte automática de verdade.",
          correct: true,
        },
        {
          label: "Se a resposta estiver bem escrita, ela já é suficientemente confiável.",
          explanation:
            "Incorreto. Fluidez não é evidência de precisão nem de adequação académica.",
          correct: false,
        },
        {
          label: "IA só é relevante para cursos técnicos e de computação.",
          explanation:
            "Incorreto. Ela impacta escrita, ensino, pesquisa, gestão e integridade em várias áreas.",
          correct: false,
        },
      ],
    },
    {
      id: "prompting-melhor",
      question: "O que torna um prompt mais útil no contexto académico?",
      options: [
        {
          label:
            "Definir tarefa, contexto, formato desejado e critérios de qualidade.",
          explanation:
            "Correto. Quanto mais claro o pedido, mais útil e auditável tende a ser o apoio recebido.",
          correct: true,
        },
        {
          label:
            "Fazer o pedido o mais vago possível para a IA completar tudo sozinha.",
          explanation:
            "Incorreto. Pedidos vagos geram respostas vagas ou desalinhadas.",
          correct: false,
        },
        {
          label:
            "Pedir diretamente o texto final para entrega, sem explicar mais nada.",
          explanation:
            "Incorreto. Isso aproxima o uso da terceirização intelectual e enfraquece a aprendizagem.",
          correct: false,
        },
      ],
    },
    {
      id: "escrita-academica-ia",
      question: "Qual uso abaixo é mais alinhado com integridade em escrita académica?",
      options: [
        {
          label:
            "Usar IA para sugerir melhorias de clareza num rascunho já escrito por você.",
          explanation:
            "Correto. Aqui a IA apoia a forma, enquanto a análise e o argumento continuam sob autoria humana.",
          correct: true,
        },
        {
          label:
            "Pedir à IA que escreva a discussão inteira a partir de um tema geral.",
          explanation:
            "Incorreto. Isso desloca a autoria intelectual de forma inadequada.",
          correct: false,
        },
        {
          label: "Copiar referências sugeridas pela IA sem abrir as fontes.",
          explanation:
            "Incorreto. Referências precisam ser verificadas diretamente.",
          correct: false,
        },
      ],
    },
    {
      id: "apoio-investigacao",
      question: "Qual é um uso mais responsável da IA numa investigação?",
      options: [
        {
          label:
            "Usar IA para organizar perguntas e subtemas antes da busca bibliográfica formal.",
          explanation:
            "Correto. Isso ajuda na fase exploratória sem substituir leitura, método ou validação.",
          correct: true,
        },
        {
          label:
            "Usar IA para gerar automaticamente a lista final de referências do artigo.",
          explanation:
            "Incorreto. Isso aumenta o risco de referências falsas ou imprecisas.",
          correct: false,
        },
        {
          label:
            "Confiar na síntese da IA e reduzir a leitura direta das fontes ao mínimo.",
          explanation:
            "Incorreto. A leitura crítica continua central no trabalho de investigação.",
          correct: false,
        },
      ],
    },
    {
      id: "integridade-autoria",
      question: "Qual exemplo mostra disclosure mais claro sobre uso de IA?",
      options: [
        {
          label:
            "Usei IA para sugerir melhorias de clareza num rascunho autoral e revi todas as alterações antes de submeter.",
          explanation:
            "Correto. A declaração explica o tipo de apoio e mantém a responsabilidade final clara.",
          correct: true,
        },
        {
          label: "Usei ferramentas modernas durante o processo.",
          explanation:
            "Incorreto. A frase é vaga e não mostra o impacto real da ajuda recebida.",
          correct: false,
        },
        {
          label: "Usei IA, por isso qualquer erro remanescente não é meu.",
          explanation:
            "Incorreto. A responsabilidade continua com quem utiliza e entrega o trabalho.",
          correct: false,
        },
      ],
    },
    {
      id: "verificacao-referencias-falsas",
      question: "Qual prática reduz melhor o risco de referências falsas?",
      options: [
        {
          label:
            "Abrir a fonte real e confirmar autor, título, ano, contexto e pertinência ao argumento.",
          explanation:
            "Correto. A verificação precisa sair da resposta automática e ir à fonte real.",
          correct: true,
        },
        {
          label: "Pedir a outra IA que confirme a primeira resposta.",
          explanation:
            "Incorreto. Outra IA pode repetir o mesmo erro com igual confiança.",
          correct: false,
        },
        {
          label:
            "Confiar na referência se o nome do periódico e o DOI parecerem plausíveis.",
          explanation:
            "Incorreto. Plausibilidade não substitui abertura e conferência da fonte.",
          correct: false,
        },
      ],
    },
  ],
  en: [
    {
      id: "fundamentos-ia",
      question: "Which sentence best describes the role of AI in academic work?",
      options: [
        {
          label:
            "AI can support tasks, but it still requires context, verification, and human responsibility.",
          explanation:
            "Correct. In Nzeru, AI is a support tool, not an automatic source of truth.",
          correct: true,
        },
        {
          label: "If the answer is well written, it is already reliable enough.",
          explanation:
            "Incorrect. Fluency is not evidence of accuracy or academic suitability.",
          correct: false,
        },
        {
          label: "AI only matters for technical or computing degrees.",
          explanation:
            "Incorrect. It affects writing, teaching, research, management, and integrity across many fields.",
          correct: false,
        },
      ],
    },
    {
      id: "prompting-melhor",
      question: "What makes a prompt more useful in an academic context?",
      options: [
        {
          label:
            "Defining the task, context, desired format, and quality criteria.",
          explanation:
            "Correct. The clearer the request, the more useful and reviewable the support tends to be.",
          correct: true,
        },
        {
          label:
            "Making the request as vague as possible so the AI completes everything on its own.",
          explanation:
            "Incorrect. Vague requests generate vague or misaligned outputs.",
          correct: false,
        },
        {
          label:
            "Asking directly for the final submission text without any explanation.",
          explanation:
            "Incorrect. That moves the use closer to intellectual outsourcing and weakens learning.",
          correct: false,
        },
      ],
    },
    {
      id: "escrita-academica-ia",
      question: "Which use is more aligned with integrity in academic writing?",
      options: [
        {
          label:
            "Using AI to suggest clarity improvements on a draft you already wrote.",
          explanation:
            "Correct. Here AI supports form while analysis and argument remain under human authorship.",
          correct: true,
        },
        {
          label:
            "Asking AI to write the entire discussion section from a general topic.",
          explanation:
            "Incorrect. That shifts intellectual authorship in an inappropriate way.",
          correct: false,
        },
        {
          label: "Copying references suggested by AI without opening the sources.",
          explanation:
            "Incorrect. References must be checked directly.",
          correct: false,
        },
      ],
    },
    {
      id: "apoio-investigacao",
      question: "What is a more responsible use of AI in research?",
      options: [
        {
          label:
            "Using AI to organise questions and subtopics before a formal literature search.",
          explanation:
            "Correct. This helps in the exploratory stage without replacing reading, method, or validation.",
          correct: true,
        },
        {
          label:
            "Using AI to automatically generate the final reference list of an article.",
          explanation:
            "Incorrect. This raises the risk of false or inaccurate references.",
          correct: false,
        },
        {
          label:
            "Trusting the AI summary and reducing direct reading of sources to a minimum.",
          explanation:
            "Incorrect. Critical reading remains central in research work.",
          correct: false,
        },
      ],
    },
    {
      id: "integridade-autoria",
      question: "Which example shows clearer disclosure of AI use?",
      options: [
        {
          label:
            "I used AI to suggest clarity improvements on an authored draft and reviewed every change before submitting.",
          explanation:
            "Correct. The statement explains the type of support and keeps final responsibility clear.",
          correct: true,
        },
        {
          label: "I used modern tools during the process.",
          explanation:
            "Incorrect. The sentence is vague and does not show the real impact of the help received.",
          correct: false,
        },
        {
          label: "I used AI, so any remaining error is not mine.",
          explanation:
            "Incorrect. Responsibility remains with the person using and submitting the work.",
          correct: false,
        },
      ],
    },
    {
      id: "verificacao-referencias-falsas",
      question: "Which practice best reduces the risk of false references?",
      options: [
        {
          label:
            "Open the real source and confirm author, title, year, context, and relevance to the argument.",
          explanation:
            "Correct. Verification needs to move beyond the automated answer and into the real source.",
          correct: true,
        },
        {
          label: "Ask another AI to confirm the first answer.",
          explanation:
            "Incorrect. Another AI may repeat the same error with equal confidence.",
          correct: false,
        },
        {
          label:
            "Trust the reference if the journal name and DOI seem plausible.",
          explanation:
            "Incorrect. Plausibility does not replace opening and checking the source.",
          correct: false,
        },
      ],
    },
  ],
};

export function getQuizItems(locale: Locale) {
  return quizItemsByLocale[locale];
}

export const quizItems = quizItemsByLocale.pt;
