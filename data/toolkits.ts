import type { Toolkit } from "@/lib/types";
import type { Locale } from "@/lib/i18n";

export const toolkits: Toolkit[] = [
  {
    slug: "fundamentos-ia",
    title: "Fundamentos da IA",
    intro:
      "Uma introdução clara ao que IA é, ao que IA generativa faz bem e aos limites que importam no contexto académico.",
    shortDescription:
      "Base comum para entender IA sem hype, com foco em uso educativo, rigor e responsabilidade.",
    audience: ["estudante", "docente", "pesquisador", "instituicao"],
    category: "fundamentos-ia",
    level: "Inicial",
    featured: true,
    whoItIsFor: [
      "Quem está a começar do zero",
      "Docentes que precisam explicar IA a estudantes",
      "Equipas institucionais que procuram linguagem comum",
    ],
    whenItHelps: [
      "Antes de usar ferramentas generativas com mais frequência",
      "Quando um grupo precisa alinhar conceitos básicos",
      "Ao distinguir utilidade real de entusiasmo exagerado",
    ],
    whenNotToRelyOnIt: [
      "Como substituto de formação técnica especializada",
      "Como argumento para confiar automaticamente em qualquer resposta da IA",
    ],
    methodSteps: [
      "Distinguir IA ampla, IA generativa e ferramentas específicas.",
      "Mapear tarefas académicas em que a IA pode apoiar sem substituir julgamento.",
      "Reconhecer limites frequentes: alucinação, superficialidade, viés e falsa confiança.",
      "Definir perguntas básicas de verificação antes de confiar numa saída.",
    ],
    commonMistakes: [
      "Pensar que a IA compreende como uma pessoa",
      "Tomar respostas fluentes como respostas certas",
      "Falar de IA de forma genérica sem contexto disciplinar",
    ],
    ethicalCheckpoint:
      "Se a pessoa que usa a IA não consegue explicar como verificou o resultado e por que decidiu usá-lo, o processo ainda não está suficientemente sólido.",
    scenario: {
      title: "Explicar IA a uma turma de primeiro ano",
      context:
        "Uma docente precisa introduzir IA generativa numa disciplina em que os estudantes têm pouco contacto com o tema.",
      response:
        "Este toolkit ajuda a construir uma explicação simples e honesta: o que a IA faz, onde erra e por que o julgamento humano continua central.",
    },
    selfCheckId: "fundamentos-ia",
    relatedResourceSlug: "guia-primeiros-passos-ia",
    relatedToolSlug: "chatgpt",
    nextToolkitSlug: "prompting-melhor",
  },
  {
    slug: "prompting-melhor",
    title: "Prompting Melhor",
    intro:
      "Um método simples para transformar pedidos vagos em instruções mais úteis, mais específicas e mais verificáveis.",
    shortDescription:
      "Ajuda a obter respostas mais relevantes sem tratar a IA como substituta do trabalho intelectual.",
    audience: ["estudante", "docente", "pesquisador"],
    category: "prompting",
    level: "Inicial",
    featured: true,
    whoItIsFor: [
      "Estudantes que querem estruturar melhor pedidos de estudo",
      "Docentes que precisam gerar materiais de apoio com mais precisão",
      "Pesquisadores que usam IA para tarefas delimitadas de exploração",
    ],
    whenItHelps: [
      "Quando o primeiro resultado da IA sai genérico ou pouco útil",
      "Ao pedir planos, tabelas, perguntas ou quadros comparativos",
      "Quando é preciso deixar claro formato, objetivo e limites",
    ],
    whenNotToRelyOnIt: [
      "Para pedir diretamente o trabalho final que deveria ser produzido por você",
      "Quando a tarefa envolve dados sensíveis ou materiais que não devem ser enviados a plataformas externas",
    ],
    methodSteps: [
      "Defina a tarefa com um verbo claro: explicar, comparar, estruturar, revisar ou questionar.",
      "Acrescente contexto suficiente: público, nível, área e objetivo.",
      "Peça um formato útil: tabela, checklist, plano, resumo estruturado ou perguntas.",
      "Inclua limites e critérios: o que não deve ser feito, o que precisa de verificação e o que deve ser mantido curto ou específico.",
    ],
    commonMistakes: [
      "Fazer pedidos vagos como 'faz um texto sobre isso'",
      "Esquecer de dizer para quem a resposta é",
      "Não pedir limites, dúvidas ou pontos a verificar",
    ],
    ethicalCheckpoint:
      "Um bom prompt não transforma a IA numa autora invisível; ele torna o apoio mais claro, mais delimitado e mais fácil de rever criticamente.",
    scenario: {
      title: "Organizar um plano de estudo",
      context:
        "Um estudante quer usar IA para se preparar para uma prova sem depender de resumos prontos.",
      response:
        "Em vez de pedir 'explica toda a matéria', ele pede um plano de estudo de 7 dias com tópicos, perguntas de revisão e alertas sobre conceitos frequentemente confundidos.",
    },
    selfCheckId: "prompting-melhor",
    relatedResourceSlug: "guia-primeiros-passos-ia",
    relatedToolSlug: "chatgpt",
    nextToolkitSlug: "escrita-academica-ia",
  },
  {
    slug: "escrita-academica-ia",
    title: "Escrita Académica com IA",
    intro:
      "Uma abordagem cuidadosa para usar IA em estrutura, clareza e revisão linguística sem perder autoria nem rigor argumentativo.",
    shortDescription:
      "Foca apoio à escrita já existente, não geração integral de texto académico.",
    audience: ["estudante", "pesquisador", "docente"],
    category: "escrita-academica",
    level: "Intermédio",
    featured: true,
    whoItIsFor: [
      "Estudantes a rever organização e clareza de rascunhos próprios",
      "Pesquisadores a refinar abstracts, introduções e transições",
      "Docentes que querem modelar revisão responsável",
    ],
    whenItHelps: [
      "Depois de existir um rascunho produzido por você",
      "Quando a dificuldade está em clareza, estrutura, concisão ou fluidez",
      "Ao preparar disclosure honesto sobre o tipo de apoio recebido",
    ],
    whenNotToRelyOnIt: [
      "Para gerar um ensaio, artigo ou discussão completa sem trabalho autoral",
      "Quando a ferramenta começa a introduzir ideias, interpretações ou referências que você não controlou",
    ],
    methodSteps: [
      "Comece com notas, argumentos ou rascunho próprios.",
      "Peça ajuda delimitada: estrutura, clareza, títulos, parágrafos ou revisão linguística.",
      "Compare alterações com o sentido original do texto.",
      "Revise se algo mudou no argumento, na evidência ou na voz autoral antes de aceitar a versão final.",
    ],
    commonMistakes: [
      "Aceitar reformulações que alteram o argumento sem perceber",
      "Uniformizar demais o texto e perder voz própria",
      "Deixar a IA introduzir claims e referências não verificadas",
    ],
    ethicalCheckpoint:
      "Se a IA está a decidir o que você pensa e não apenas ajudando a expressar melhor o que você já pensou, o limite da autoria ficou comprometido.",
    scenario: {
      title: "Refinar um resumo de artigo",
      context:
        "Uma pesquisadora tem um abstract válido, mas muito denso e pouco claro.",
      response:
        "Ela usa IA para propor cortes, reorganizar frases e apontar trechos vagos, mas revê tudo manualmente e preserva a substância do argumento.",
    },
    selfCheckId: "escrita-academica-ia",
    relatedResourceSlug: "template-divulgacao-uso-ia",
    relatedToolSlug: "deepl-write",
    nextToolkitSlug: "integridade-autoria",
  },
  {
    slug: "apoio-investigacao",
    title: "Apoio à Investigação",
    intro:
      "Um guia para usar IA na fase exploratória da investigação sem confundir apoio à descoberta com validação científica.",
    shortDescription:
      "Ajuda a abrir perguntas, organizar temas e apoiar revisão preliminar de literatura com mais critério.",
    audience: ["pesquisador", "estudante"],
    category: "apoio-investigacao",
    level: "Intermédio",
    whoItIsFor: [
      "Pesquisadores a iniciar um novo tema",
      "Estudantes de pós-graduação a estruturar revisão inicial",
      "Quem precisa abrir perguntas antes da busca formal",
    ],
    whenItHelps: [
      "Na fase inicial de enquadramento e exploração",
      "Ao listar subtemas, perguntas ou ângulos de investigação",
      "Quando se precisa organizar pistas antes de ir às bases académicas",
    ],
    whenNotToRelyOnIt: [
      "Como substituto de leitura crítica e seleção metodológica",
      "Para produzir referências finais ou sínteses definitivas sem conferir fontes",
    ],
    methodSteps: [
      "Use IA para abrir perguntas e subtemas, não para fechar conclusões.",
      "Transforme as pistas geradas em estratégia real de busca bibliográfica.",
      "Leia, selecione e compare fontes diretamente.",
      "Volte à IA apenas para apoiar organização, categorização ou linguagem de síntese preliminar.",
    ],
    commonMistakes: [
      "Tratar uma síntese automática como revisão de literatura pronta",
      "Citar autores ou artigos sem abrir as fontes",
      "Usar IA para poupar leitura em vez de orientar leitura",
    ],
    ethicalCheckpoint:
      "IA pode ajudar a abrir caminhos, mas o rigor da investigação depende de leitura, método, rastreabilidade e decisão intelectual humana.",
    scenario: {
      title: "Mapear um tema emergente",
      context:
        "Um pesquisador quer iniciar uma revisão sobre uso de IA em avaliação formativa no ensino superior.",
      response:
        "O toolkit ajuda a gerar subtemas e perguntas iniciais, mas deixa claro que a revisão rigorosa só acontece nas fontes reais e na leitura crítica.",
    },
    selfCheckId: "apoio-investigacao",
    relatedResourceSlug: "checklist-verificacao-referencias",
    relatedToolSlug: "elicit",
    nextToolkitSlug: "verificacao-referencias-falsas",
  },
  {
    slug: "integridade-autoria",
    title: "Integridade e Autoria",
    intro:
      "Um guia para distinguir apoio legítimo, transparência responsável e terceirização indevida do trabalho intelectual.",
    shortDescription:
      "Ajuda a pensar disclosure, limites de uso e responsabilidade autoral com mais clareza.",
    audience: ["estudante", "docente", "pesquisador", "instituicao"],
    category: "integridade-autoria",
    level: "Intermédio",
    featured: true,
    whoItIsFor: [
      "Estudantes que precisam declarar uso de IA com honestidade",
      "Docentes que querem definir expectativas claras",
      "Pesquisadores e instituições a clarificar autoria e accountability",
    ],
    whenItHelps: [
      "Ao decidir o que deve ser declarado sobre uso de IA",
      "Quando é preciso diferenciar apoio à forma de geração substantiva de conteúdo",
      "Ao desenhar orientações mais claras para disciplinas ou projetos",
    ],
    whenNotToRelyOnIt: [
      "Como fórmula vaga para mascarar dependência excessiva da ferramenta",
      "Quando se quer transformar transparência em desculpa para um uso inadequado",
    ],
    methodSteps: [
      "Identifique que tipo de ajuda a IA deu: ideias, estrutura, linguagem, revisão ou síntese.",
      "Descreva o que permaneceu sob autoria e decisão humana.",
      "Explique verificações e revisões feitas antes da entrega ou publicação.",
      "Ajuste o disclosure ao contexto: curso, revista, projeto ou política local.",
    ],
    commonMistakes: [
      "Escrever apenas 'usei IA' sem explicar como",
      "Omitir quando a ferramenta alterou estrutura ou formulação de forma relevante",
      "Confundir transparência com autorização para qualquer uso",
    ],
    ethicalCheckpoint:
      "Ser transparente sobre o uso de IA não elimina a obrigação de avaliar se esse uso foi adequado em primeiro lugar.",
    scenario: {
      title: "Declarar revisão de linguagem",
      context:
        "Uma estudante usou IA apenas para melhorar clareza e gramática num ensaio já escrito por ela.",
      response:
        "O toolkit ajuda a formular uma nota curta e honesta, explicando o tipo de apoio recebido sem exagerar nem esconder o impacto real.",
    },
    selfCheckId: "integridade-autoria",
    relatedResourceSlug: "template-divulgacao-uso-ia",
    relatedToolSlug: "deepl-write",
    nextToolkitSlug: "verificacao-referencias-falsas",
  },
  {
    slug: "verificacao-referencias-falsas",
    title: "Verificação e Referências Falsas",
    intro:
      "Um método explícito para conferir saídas, rastrear fontes e reduzir o risco de citações inventadas ou mal atribuídas.",
    shortDescription:
      "Transforma verificação numa prática sistemática, não num gesto ocasional de última hora.",
    audience: ["estudante", "docente", "pesquisador", "instituicao"],
    category: "verificacao",
    level: "Intermédio",
    featured: true,
    whoItIsFor: [
      "Qualquer pessoa que use IA para gerar informação factual ou bibliográfica",
      "Docentes que preparam materiais com apoio de IA",
      "Pesquisadores e estudantes que citam fontes com frequência",
    ],
    whenItHelps: [
      "Sempre que a IA produzir fatos, números, autores, anos ou referências",
      "Antes de citar, ensinar, publicar ou circular conteúdo com apoio de IA",
      "Quando uma resposta parece demasiado segura, mas sem base evidente",
    ],
    whenNotToRelyOnIt: [
      "Como verificação superficial feita por outra IA",
      "Como substituto de abrir a fonte original e confirmar contexto",
    ],
    methodSteps: [
      "Sublinhe fatos, nomes, dados e referências que precisam de conferência.",
      "Abra as fontes originais e confirme existência, correspondência e pertinência.",
      "Verifique se a afirmação usada realmente aparece na fonte e no sentido correto.",
      "Registe dúvidas, descarte o que não puder ser sustentado e corrija antes de usar.",
    ],
    commonMistakes: [
      "Pedir à própria IA que confirme o que ela mesma gerou",
      "Confiar em referências plausíveis sem abrir o texto real",
      "Verificar um detalhe e assumir que o resto também está certo",
    ],
    ethicalCheckpoint:
      "No contexto académico, verificar não é um extra: é parte do próprio trabalho responsável quando se usa IA.",
    scenario: {
      title: "Conferir três artigos sugeridos por IA",
      context:
        "Um pesquisador recebe de uma ferramenta três referências aparentemente perfeitas para o seu tema.",
      response:
        "Este toolkit orienta a confirmar DOI, autor, título, ano, pertinência e correspondência entre a referência e o argumento antes de citar qualquer item.",
    },
    selfCheckId: "verificacao-referencias-falsas",
    relatedResourceSlug: "checklist-verificacao-referencias",
    relatedToolSlug: "zotero",
    nextToolkitSlug: "integridade-autoria",
  },
];

export const toolkitCategoryLabels: Record<Toolkit["category"], string> = {
  "fundamentos-ia": "Fundamentos da IA",
  prompting: "Prompting",
  "escrita-academica": "Escrita Académica",
  "apoio-investigacao": "Apoio à Investigação",
  "integridade-autoria": "Integridade e Autoria",
  verificacao: "Verificação",
  "apoio-ensino": "Apoio ao Ensino",
  "prontidao-institucional": "Prontidão Institucional",
};

export const audienceLabels: Record<Toolkit["audience"][number], string> = {
  estudante: "Estudante",
  docente: "Docente",
  pesquisador: "Pesquisador",
  instituicao: "Instituição",
};

const toolkitCategoryLabelsEn: Record<Toolkit["category"], string> = {
  "fundamentos-ia": "AI Fundamentals",
  prompting: "Prompting",
  "escrita-academica": "Academic Writing",
  "apoio-investigacao": "Research Support",
  "integridade-autoria": "Integrity and Authorship",
  verificacao: "Verification",
  "apoio-ensino": "Teaching Support",
  "prontidao-institucional": "Institutional Readiness",
};

const audienceLabelsEn: Record<Toolkit["audience"][number], string> = {
  estudante: "Student",
  docente: "Teacher / Lecturer",
  pesquisador: "Researcher",
  instituicao: "Institution",
};

export function getToolkitCategoryLabel(locale: Locale, category: Toolkit["category"]) {
  return locale === "en" ? toolkitCategoryLabelsEn[category] : toolkitCategoryLabels[category];
}

export function getAudienceLabel(locale: Locale, role: Toolkit["audience"][number]) {
  return locale === "en" ? audienceLabelsEn[role] : audienceLabels[role];
}

export function getToolkitBySlug(slug: string) {
  return toolkits.find((toolkit) => toolkit.slug === slug);
}
