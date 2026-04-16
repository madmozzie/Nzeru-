import type { Tool, ToolCategory, ToolRiskLevel, ToolUseCase } from "@/lib/types";

export const toolCategoryLabels: Record<ToolCategory, string> = {
  "apoio-escrita": "Apoio à escrita",
  "apoio-investigacao": "Apoio à investigação",
  "leitura-sintese": "Leitura e síntese",
  "linguagem-traducao": "Linguagem e tradução",
  "estudo-produtividade": "Estudo e produtividade",
  "citacao-verificacao": "Citação e verificação",
  "apresentacao-ensino": "Apresentação e ensino",
};

export const toolUseCaseLabels: Record<ToolUseCase, string> = {
  brainstorm: "Brainstorming",
  outline: "Estruturar ideias",
  rewrite: "Reformular texto",
  summarise: "Resumir",
  translate: "Traduzir",
  "explain-concepts": "Explicar conceitos",
  "prepare-classes": "Preparar aulas",
  "structure-research": "Estruturar investigação",
  "find-funding": "Mapear financiamento",
  "verify-claims": "Verificar afirmações",
  "improve-language": "Melhorar linguagem",
};

export const toolRiskLevelLabels: Record<ToolRiskLevel, string> = {
  Baixo: "Risco baixo",
  Médio: "Risco médio",
  Elevado: "Risco elevado",
};

export const tools: Tool[] = [
  {
    slug: "chatgpt",
    title: "ChatGPT",
    description:
      "Assistente geral útil para explorar ideias, estruturar pedidos e obter explicações iniciais, desde que a verificação venha a seguir.",
    category: "estudo-produtividade",
    audiences: ["estudante", "docente", "pesquisador"],
    tasks: ["brainstorm", "outline", "explain-concepts", "summarise"],
    riskLevel: "Médio",
    featured: true,
    whatItIs:
      "Uma ferramenta conversacional de uso geral. Funciona bem como apoio inicial, mas não deve ser tratada como fonte fiável por si só.",
    usefulFor: [
      "Explorar perguntas iniciais sobre um tema novo",
      "Estruturar planos de estudo, tópicos de aula ou esboços de texto",
      "Transformar pedidos vagos em pedidos mais claros e específicos",
    ],
    whoItMayHelp: [
      "Estudantes a organizar estudo e revisão",
      "Docentes a preparar atividades ou exemplos rápidos",
      "Pesquisadores a abrir linhas preliminares de exploração",
    ],
    goodAcademicUseCases: [
      "Gerar perguntas de revisão a partir de notas já estudadas",
      "Pedir uma estrutura para um resumo que depois será escrito por você",
      "Solicitar explicações introdutórias antes de ir para fontes reais",
    ],
    poorUseCases: [
      "Pedir um ensaio completo para submeter como seu",
      "Aceitar referências sem abrir e conferir as fontes",
      "Usar respostas fluentes como prova de rigor académico",
    ],
    strengths: [
      "Flexível para tarefas muito diferentes",
      "Útil para refinar prompts e clarificar objetivos",
      "Pode acelerar organização preliminar de trabalho",
    ],
    limitations: [
      "Pode inventar fatos, autores e referências",
      "Nem sempre distingue nuance disciplinar sem contexto suficiente",
      "Tende a soar convincente mesmo quando erra",
    ],
    integrityCheckpoint:
      "Use-o para apoiar raciocínio e estrutura, não para terceirizar autoria nem substituir leitura e verificação.",
    privacyCaution:
      "Evite colar dados pessoais, avaliações internas, informação sensível de estudantes ou manuscritos confidenciais sem verificar a política de dados da ferramenta.",
    workflow: [
      "Comece em Learn com Fundamentos da IA para enquadrar limites.",
      "Passe por Use com Prompting Melhor para formular um pedido claro.",
      "Volte a Verify com o toolkit de Verificação antes de citar ou usar informação factual.",
      "Reflita em Govern se o contexto exige disclosure ou restrições institucionais.",
    ],
    alternativeSlugs: ["claude", "notebooklm"],
    relatedToolkitSlug: "prompting-melhor",
    relatedResourceSlug: "ficha-prompts-estudantes",
  },
  {
    slug: "claude",
    title: "Claude",
    description:
      "Assistente útil para trabalhar com texto longo, análise de rascunhos e síntese inicial de documentos, ainda com necessidade de revisão humana.",
    category: "apoio-escrita",
    audiences: ["estudante", "docente", "pesquisador"],
    tasks: ["rewrite", "summarise", "outline", "improve-language"],
    riskLevel: "Médio",
    featured: true,
    whatItIs:
      "Uma ferramenta conversacional orientada para leitura e escrita longas. Pode ajudar a comparar estrutura, clareza e coerência em rascunhos.",
    usefulFor: [
      "Comentar a estrutura de um texto já escrito",
      "Resumir documentos de trabalho para apoiar revisão inicial",
      "Sugerir reformulações com foco em clareza e tom",
    ],
    whoItMayHelp: [
      "Estudantes que já têm um rascunho e precisam rever organização",
      "Docentes a depurar instruções e guiões de aula",
      "Pesquisadores a clarificar resumos, abstracts e notas de leitura",
    ],
    goodAcademicUseCases: [
      "Pedir sugestões para tornar um texto mais claro sem mudar o argumento",
      "Comparar duas versões de um resumo para decidir qual comunica melhor",
      "Solicitar perguntas críticas sobre um rascunho produzido por você",
    ],
    poorUseCases: [
      "Entregar uma revisão automática sem ler as alterações",
      "Aceitar interpretações de texto sem regressar ao documento original",
      "Substituir revisão disciplinar por revisão genérica da IA",
    ],
    strengths: [
      "Trabalha bem com blocos maiores de texto",
      "Ajuda a identificar repetição, ambiguidade e desorganização",
      "Pode apoiar revisão linguística sem começar do zero",
    ],
    limitations: [
      "Pode simplificar demais nuance conceptual",
      "Nem sempre preserva voz autoral ou precisão disciplinar",
      "Reformulações convincentes podem deslocar o sentido original",
    ],
    integrityCheckpoint:
      "Se a ferramenta está a decidir o conteúdo substantivo do texto, já deixou de ser mero apoio à revisão.",
    privacyCaution:
      "Não envie pareceres confidenciais, dados de participantes ou manuscritos sujeitos a embargo sem antes avaliar termos de uso e risco institucional.",
    workflow: [
      "Use-o depois de produzir notas ou rascunho próprios.",
      "Cruze o resultado com Escrita Académica com IA para preservar autoria.",
      "Faça disclosure quando a revisão linguística ou estrutural tiver impacto relevante.",
    ],
    alternativeSlugs: ["chatgpt", "deepl-write"],
    relatedToolkitSlug: "escrita-academica-ia",
    relatedResourceSlug: "template-divulgacao-uso-ia",
  },
  {
    slug: "perplexity",
    title: "Perplexity",
    description:
      "Ferramenta de pesquisa conversacional que pode ajudar a localizar pistas, perguntas e fontes para leitura posterior.",
    category: "apoio-investigacao",
    audiences: ["estudante", "docente", "pesquisador"],
    tasks: ["structure-research", "verify-claims", "summarise"],
    riskLevel: "Médio",
    featured: true,
    whatItIs:
      "Um motor de pesquisa conversacional que responde com texto e links. É útil para orientação inicial, não para substituição da pesquisa bibliográfica rigorosa.",
    usefulFor: [
      "Levantar pistas iniciais sobre um tema",
      "Comparar respostas com ligações para materiais a abrir depois",
      "Descobrir termos alternativos para pesquisa mais precisa",
    ],
    whoItMayHelp: [
      "Estudantes a começar uma revisão exploratória",
      "Docentes a procurar exemplos ou casos recentes para aula",
      "Pesquisadores a abrir trilhos de pesquisa antes da busca formal",
    ],
    goodAcademicUseCases: [
      "Pedir subtemas relevantes para uma revisão inicial",
      "Gerar termos de pesquisa para bases académicas e bibliotecas",
      "Usar os links sugeridos como ponto de partida para leitura direta",
    ],
    poorUseCases: [
      "Citar resumos sem abrir os textos fonte",
      "Tomar a presença de links como garantia de fiabilidade",
      "Usar a resposta pronta como revisão de literatura",
    ],
    strengths: [
      "Ajuda a começar quando ainda não há vocabulário suficiente",
      "Pode acelerar a descoberta de perguntas e subtemas",
      "Combina procura e resumo numa interface simples",
    ],
    limitations: [
      "Os links podem ser incompletos, irrelevantes ou mal interpretados",
      "O resumo pode condensar demais o contexto da fonte",
      "Não substitui leitura integral e seleção crítica",
    ],
    integrityCheckpoint:
      "Ferramentas de pesquisa conversacional ajudam a localizar caminhos; a responsabilidade por leitura, seleção e citação continua a ser sua.",
    privacyCaution:
      "Evite inserir dados institucionais, avaliações internas ou informação sensível em consultas abertas quando o serviço não for controlado pela sua instituição.",
    workflow: [
      "Use em Learn/Use para abrir perguntas e vocabulário.",
      "Passe para bases académicas e leitura real em apoio à investigação.",
      "Feche em Verify com conferência manual de cada afirmação e referência.",
    ],
    alternativeSlugs: ["elicit", "scite"],
    relatedToolkitSlug: "apoio-investigacao",
    relatedResourceSlug: "quickstart-revisao-literatura-ia",
  },
  {
    slug: "elicit",
    title: "Elicit",
    description:
      "Ferramenta voltada para apoio à investigação, triagem inicial de literatura e organização de perguntas de pesquisa.",
    category: "apoio-investigacao",
    audiences: ["pesquisador", "estudante"],
    tasks: ["structure-research", "summarise", "verify-claims"],
    riskLevel: "Médio",
    whatItIs:
      "Uma ferramenta focada em explorar literatura e perguntas de investigação. Ajuda mais na fase exploratória do que na validação final.",
    usefulFor: [
      "Mapear perguntas relevantes para um tema",
      "Triar artigos ou pistas de leitura numa fase inicial",
      "Organizar notas comparativas antes de aprofundar a revisão",
    ],
    whoItMayHelp: [
      "Pós-graduandos a definir escopo de revisão",
      "Pesquisadores a entrar numa área nova",
      "Equipas que precisam abrir rapidamente um mapa inicial do campo",
    ],
    goodAcademicUseCases: [
      "Gerar uma primeira lista de subquestões de investigação",
      "Comparar artigos prováveis antes de abrir a leitura integral",
      "Identificar lacunas ou agrupamentos temáticos para aprofundamento",
    ],
    poorUseCases: [
      "Apresentar a triagem automática como revisão sistemática",
      "Citar artigos sem abrir o texto integral",
      "Transferir decisão metodológica para a ferramenta",
    ],
    strengths: [
      "Ajuda a estruturar exploração inicial de literatura",
      "Organiza perguntas e artigos em torno de um foco comum",
      "Pode tornar o início da pesquisa menos disperso",
    ],
    limitations: [
      "A seleção automática não garante relevância nem qualidade",
      "Pode omitir literatura importante fora do seu alcance",
      "Sínteses iniciais ainda precisam de leitura crítica",
    ],
    integrityCheckpoint:
      "Apoio à investigação não é validação científica. Use a ferramenta para orientar leitura, não para fugir dela.",
    privacyCaution:
      "Em projetos sensíveis, evite inserir detalhes ainda não públicos sobre dados, participantes ou resultados não divulgados.",
    workflow: [
      "Comece com um foco claro de pergunta.",
      "Use o resultado para montar uma estratégia real de busca e leitura.",
      "Cruze com Verificação e Referências Falsas antes de citar qualquer material.",
    ],
    alternativeSlugs: ["perplexity", "scite"],
    relatedToolkitSlug: "apoio-investigacao",
    relatedResourceSlug: "guia-revisao-literatura-com-ia",
  },
  {
    slug: "scite",
    title: "Scite",
    description:
      "Ferramenta útil para observar contexto de citações e verificar como um artigo foi apoiado, contrastado ou discutido por outros.",
    category: "citacao-verificacao",
    audiences: ["pesquisador", "docente", "estudante"],
    tasks: ["verify-claims", "structure-research"],
    riskLevel: "Baixo",
    whatItIs:
      "Uma ferramenta centrada em contexto de citação. Ajuda a olhar para a circulação de um artigo, mas não elimina a necessidade de leitura direta.",
    usefulFor: [
      "Ver se um artigo foi apoiado ou criticado por trabalhos posteriores",
      "Identificar rapidamente padrões de citação em torno de um claim",
      "Apoiar triagem inicial de fontes para leitura mais cuidada",
    ],
    whoItMayHelp: [
      "Pesquisadores a validar relevância de artigos",
      "Docentes a preparar leituras comentadas",
      "Estudantes a aprender que uma citação isolada não basta",
    ],
    goodAcademicUseCases: [
      "Verificar se uma afirmação muito repetida tem sustentação consistente",
      "Explorar debate em torno de um artigo antes de o ensinar",
      "Usar o contexto de citação como pista para leitura aprofundada",
    ],
    poorUseCases: [
      "Assumir que um artigo é bom apenas por ser muito citado",
      "Trocar leitura do artigo por leitura do contexto de citação",
      "Usar o resultado como selo automático de qualidade",
    ],
    strengths: [
      "Torna o contexto de citação mais visível",
      "Ajuda a identificar debate e contestação",
      "É útil para verificação de claims recorrentes",
    ],
    limitations: [
      "Não cobre toda a literatura nem todas as disciplinas da mesma forma",
      "O contexto de citação ainda precisa de interpretação humana",
      "Um padrão de citação não substitui análise metodológica",
    ],
    integrityCheckpoint:
      "Verificar citação não é contar menções; é entender se a fonte sustenta mesmo o uso que você quer fazer dela.",
    privacyCaution:
      "O risco de dados sensíveis é menor aqui, mas continua a ser prudente evitar copiar notas privadas ou informação institucional interna para consultas desnecessárias.",
    workflow: [
      "Use-o na etapa Verify para testar afirmações e rastrear apoio crítico.",
      "Volte à fonte original e ao artigo citante antes de concluir algo.",
      "Documente a verificação no seu processo de escrita ou ensino.",
    ],
    alternativeSlugs: ["zotero", "perplexity"],
    relatedToolkitSlug: "verificacao-referencias-falsas",
    relatedResourceSlug: "checklist-verificacao-saidas",
  },
  {
    slug: "notebooklm",
    title: "NotebookLM",
    description:
      "Ferramenta de apoio à leitura e estudo baseada em materiais carregados pelo utilizador, útil para síntese orientada por fontes escolhidas por você.",
    category: "leitura-sintese",
    audiences: ["estudante", "docente", "pesquisador"],
    tasks: ["summarise", "explain-concepts", "outline"],
    riskLevel: "Médio",
    whatItIs:
      "Uma ferramenta de síntese e conversa sobre documentos fornecidos pelo utilizador. É mais útil quando as fontes já foram escolhidas por você.",
    usefulFor: [
      "Organizar notas de leitura a partir de PDFs ou textos selecionados",
      "Pedir sínteses comparativas de materiais já conhecidos",
      "Gerar perguntas de revisão baseadas em documentos reais",
    ],
    whoItMayHelp: [
      "Estudantes a estudar a partir de leituras indicadas",
      "Docentes a preparar sínteses de material de aula",
      "Pesquisadores a comparar um conjunto delimitado de fontes",
    ],
    goodAcademicUseCases: [
      "Criar perguntas de revisão a partir de um conjunto de artigos já lidos",
      "Resumir diferenças entre dois textos que você já conhece",
      "Produzir um mapa inicial de conceitos para apoiar estudo",
    ],
    poorUseCases: [
      "Confiar na síntese sem regressar aos documentos",
      "Carregar materiais que não podem ser enviados a serviços externos",
      "Tratar a síntese como substituta de leitura integral",
    ],
    strengths: [
      "Mantém a conversa ancorada em materiais definidos por você",
      "Pode apoiar estudo e revisão com mais foco",
      "Ajuda a comparar documentos sem partir de uma folha em branco",
    ],
    limitations: [
      "Ainda pode omitir nuance ou simplificar argumento",
      "A qualidade depende da qualidade e pertinência dos documentos carregados",
      "Não resolve sozinho problemas de autoria ou verificação",
    ],
    integrityCheckpoint:
      "Uma síntese ancorada em documentos continua a exigir leitura ativa, seleção crítica e responsabilidade pelo que é citado ou ensinado.",
    privacyCaution:
      "Só carregue documentos quando tiver clareza sobre política de dados, licenças e sensibilidade do material.",
    workflow: [
      "Selecione primeiro materiais legítimos e relevantes.",
      "Use a ferramenta para apoiar comparação e revisão.",
      "Volte aos textos antes de escrever, citar ou avaliar.",
    ],
    alternativeSlugs: ["claude", "chatgpt"],
    relatedToolkitSlug: "fundamentos-ia",
    relatedResourceSlug: "checklist-leitura-com-ia",
  },
  {
    slug: "deepl",
    title: "DeepL",
    description:
      "Ferramenta de tradução útil para apoio linguístico e comparação entre versões, sem dispensar revisão conceptual e disciplinar.",
    category: "linguagem-traducao",
    audiences: ["estudante", "docente", "pesquisador"],
    tasks: ["translate", "improve-language"],
    riskLevel: "Médio",
    whatItIs:
      "Uma ferramenta de tradução com bom desempenho em texto corrido. É útil para apoio linguístico, não para resolver sozinha precisão conceptual.",
    usefulFor: [
      "Comparar traduções de trechos académicos",
      "Apoiar redação em segunda língua",
      "Ganhar uma versão inicial para revisão humana posterior",
    ],
    whoItMayHelp: [
      "Estudantes a trabalhar entre português e inglês",
      "Docentes a adaptar instruções ou materiais de apoio",
      "Pesquisadores a clarificar formulações antes de submeter texto",
    ],
    goodAcademicUseCases: [
      "Traduzir um resumo para depois rever terminologia disciplinar",
      "Comparar opções de formulação numa língua adicional",
      "Apoiar compreensão inicial de um texto estrangeiro já selecionado",
    ],
    poorUseCases: [
      "Traduzir e submeter sem rever conceitos e termos técnicos",
      "Presumir que a ferramenta resolve nuance cultural ou terminológica",
      "Enviar texto sensível sem considerar privacidade e direitos",
    ],
    strengths: [
      "Pode melhorar fluidez entre línguas",
      "É útil para apoio rápido em formulação e compreensão",
      "Ajuda a comparar versões com rapidez",
    ],
    limitations: [
      "Nem sempre preserva terminologia especializada",
      "Pode normalizar demais estilo e voz",
      "Não valida exatidão factual nem conceptual",
    ],
    integrityCheckpoint:
      "Tradução assistida pode apoiar comunicação, mas a responsabilidade por sentido, precisão e autoria continua a ser humana.",
    privacyCaution:
      "Tenha cautela com textos inéditos, relatórios internos, dados pessoais e materiais sujeitos a confidencialidade.",
    workflow: [
      "Use a tradução como primeiro rascunho linguístico.",
      "Revise conceitos, citações e termos técnicos manualmente.",
      "Se houve impacto significativo na formulação final, considere disclosure conforme a política local.",
    ],
    alternativeSlugs: ["deepl-write", "claude"],
    relatedToolkitSlug: "escrita-academica-ia",
    relatedResourceSlug: "quickstart-traducao-revisao",
  },
  {
    slug: "deepl-write",
    title: "DeepL Write",
    description:
      "Ferramenta de apoio à reformulação e clareza de texto, especialmente útil quando o conteúdo já existe e precisa de revisão linguística.",
    category: "linguagem-traducao",
    audiences: ["estudante", "pesquisador", "docente"],
    tasks: ["rewrite", "improve-language"],
    riskLevel: "Médio",
    whatItIs:
      "Uma ferramenta focada em reescrita e melhoria linguística. Funciona melhor como apoio a texto já produzido por você.",
    usefulFor: [
      "Melhorar clareza e concisão de frases",
      "Reduzir repetição excessiva",
      "Testar alternativas de formulação antes da revisão final",
    ],
    whoItMayHelp: [
      "Estudantes que já escreveram o rascunho e precisam de clareza",
      "Pesquisadores a depurar abstracts e emails académicos",
      "Docentes a rever instruções e feedback escrito",
    ],
    goodAcademicUseCases: [
      "Pedir versões mais claras de um parágrafo já autoral",
      "Comparar alternativas de tom e concisão",
      "Usar a ferramenta como revisão final de linguagem, não de conteúdo",
    ],
    poorUseCases: [
      "Aceitar reformulações sem verificar se o argumento mudou",
      "Apagar a própria voz em nome de fluidez genérica",
      "Usar a ferramenta para produzir texto do zero",
    ],
    strengths: [
      "É direta para revisão de linguagem",
      "Ajuda a identificar frases longas ou pouco claras",
      "Pode apoiar escrita em segunda língua",
    ],
    limitations: [
      "Não distingue sempre o peso conceptual de uma escolha lexical",
      "Pode uniformizar demais o texto",
      "Não resolve problemas de evidência nem de estrutura argumentativa profunda",
    ],
    integrityCheckpoint:
      "Revisão linguística é apoio legítimo quando o conteúdo continua sob sua autoria e decisão.",
    privacyCaution:
      "O mesmo cuidado com dados sensíveis e textos inéditos continua a aplicar-se aqui.",
    workflow: [
      "Escreva primeiro com base no seu raciocínio e nas suas fontes.",
      "Use a ferramenta para clareza e legibilidade.",
      "Releia cada mudança antes de aceitar a versão final.",
    ],
    alternativeSlugs: ["deepl", "claude"],
    relatedToolkitSlug: "escrita-academica-ia",
    relatedResourceSlug: "template-divulgacao-uso-ia",
  },
  {
    slug: "zotero",
    title: "Zotero",
    description:
      "Gestor de referências e biblioteca pessoal que ajuda a organizar fontes, PDFs e citações com mais rastreabilidade.",
    category: "citacao-verificacao",
    audiences: ["estudante", "pesquisador", "docente"],
    tasks: ["structure-research", "verify-claims"],
    riskLevel: "Baixo",
    featured: true,
    whatItIs:
      "Uma ferramenta de gestão bibliográfica. Não gera rigor sozinha, mas apoia organização, metadados e rastreabilidade do trabalho com fontes.",
    usefulFor: [
      "Guardar e organizar literatura por tema",
      "Conferir e corrigir metadados de referências",
      "Produzir citações e bibliografias com mais controlo",
    ],
    whoItMayHelp: [
      "Estudantes a começar trabalho com referências",
      "Pesquisadores com bibliografias extensas",
      "Docentes a manter materiais e leituras organizados",
    ],
    goodAcademicUseCases: [
      "Criar uma biblioteca temática para uma revisão de literatura",
      "Verificar metadados antes de inserir citações no texto",
      "Partilhar listas de leitura com transparência sobre a fonte original",
    ],
    poorUseCases: [
      "Assumir que metadados importados estão sempre corretos",
      "Usar um gestor para validar referências inventadas por outras ferramentas",
      "Confiar no estilo de citação sem conferir normas locais",
    ],
    strengths: [
      "Melhora rastreabilidade do trabalho com fontes",
      "Ajuda a manter bibliografias organizadas",
      "É útil para revisão manual de referências",
    ],
    limitations: [
      "Exige organização e revisão humana",
      "Não substitui conferência de existência e pertinência da fonte",
      "Pode importar dados incompletos ou inconsistentes",
    ],
    integrityCheckpoint:
      "Ferramentas de referência ajudam na organização; a responsabilidade por citar corretamente continua a ser académica e humana.",
    privacyCaution:
      "Em bibliotecas partilhadas, tenha atenção a PDFs com restrições, materiais licenciados e notas privadas de pesquisa.",
    workflow: [
      "Guarde fontes reais e confira metadados.",
      "Cruze com Verificação e Referências Falsas antes de citar.",
      "Use a biblioteca para documentar o seu processo com mais rigor.",
    ],
    alternativeSlugs: ["scite", "elicit"],
    relatedToolkitSlug: "verificacao-referencias-falsas",
    relatedResourceSlug: "guia-referencias-falsas",
  },
  {
    slug: "gamma",
    title: "Gamma",
    description:
      "Ferramenta para estruturar apresentações e materiais visuais com rapidez, útil quando o foco está em organização inicial e não em conteúdo final.",
    category: "apresentacao-ensino",
    audiences: ["docente", "estudante", "instituicao"],
    tasks: ["prepare-classes", "outline", "summarise"],
    riskLevel: "Médio",
    whatItIs:
      "Uma ferramenta de criação de apresentações e documentos visuais. Ajuda a gerar estrutura inicial, mas precisa de revisão crítica do conteúdo.",
    usefulFor: [
      "Esboçar uma sequência de slides",
      "Organizar tópicos de aula ou workshop",
      "Converter notas em estrutura visual preliminar",
    ],
    whoItMayHelp: [
      "Docentes a preparar aulas ou workshops",
      "Equipas institucionais a estruturar materiais de sensibilização",
      "Estudantes a organizar apresentações, com supervisão crítica",
    ],
    goodAcademicUseCases: [
      "Criar a estrutura de uma aula que depois será revista e aprofundada",
      "Testar diferentes ordens de tópicos numa apresentação",
      "Produzir um primeiro deck interno para formação institucional",
    ],
    poorUseCases: [
      "Apresentar slides gerados sem rever precisão do conteúdo",
      "Trocar preparação pedagógica por automatização estética",
      "Aceitar exemplos ou dados incluídos sem conferência",
    ],
    strengths: [
      "Poupa tempo na estruturação visual inicial",
      "Ajuda a transformar listas em narrativa de slides",
      "Pode ser útil em workshops e comunicação interna",
    ],
    limitations: [
      "Pode gerar materiais genéricos e superficiais",
      "A estética não compensa falta de rigor pedagógico",
      "Exige revisão forte de factos, exemplos e adequação didática",
    ],
    integrityCheckpoint:
      "Em ensino, a qualidade da mediação pedagógica continua mais importante do que a rapidez de produção do slide.",
    privacyCaution:
      "Não carregue dados internos, imagens protegidas ou informação sensível de estudantes sem autorização e revisão institucional.",
    workflow: [
      "Defina objetivos pedagógicos antes de gerar slides.",
      "Use a ferramenta para organizar sequência, não para decidir conteúdo por si.",
      "Feche com verificação de exemplos, fontes e adequação didática.",
    ],
    alternativeSlugs: ["chatgpt", "notebooklm"],
    relatedToolkitSlug: "integridade-autoria",
    relatedResourceSlug: "slides-workshop-docente",
  },
  {
    slug: "consensus",
    title: "Consensus",
    description:
      "Ferramenta orientada para pesquisa académica e perguntas apoiadas por literatura, útil como pista inicial para verificar claims e mapear estudos.",
    category: "apoio-investigacao",
    audiences: ["pesquisador", "docente", "estudante"],
    tasks: ["verify-claims", "structure-research", "summarise"],
    riskLevel: "Médio",
    whatItIs:
      "Uma ferramenta focada em perguntas de investigação e pesquisa na literatura. É útil como apoio inicial, não como substituto de revisão crítica.",
    usefulFor: [
      "Abrir perguntas apoiadas por pistas de literatura",
      "Mapear rapidamente estudos ligados a um claim",
      "Apoiar uma primeira conversa com evidência disponível",
    ],
    whoItMayHelp: [
      "Docentes a preparar materiais baseados em literatura",
      "Pesquisadores a testar se um claim tem apoio consistente",
      "Estudantes a começar investigação orientada por evidência",
    ],
    goodAcademicUseCases: [
      "Explorar se existe investigação suficiente sobre uma pergunta",
      "Identificar termos e estudos para aprofundar em bases académicas",
      "Cruzar resultados com leitura direta das fontes citadas",
    ],
    poorUseCases: [
      "Usar o resumo da ferramenta como síntese final",
      "Assumir que a literatura recuperada é completa",
      "Citar artigos sem validar correspondência entre claim e fonte",
    ],
    strengths: [
      "Ajuda a aproximar perguntas de investigação da literatura",
      "Pode tornar claims mais verificáveis desde o início",
      "É útil para explorar perguntas baseadas em evidência",
    ],
    limitations: [
      "A cobertura pode ser parcial",
      "Sínteses automáticas ainda simplificam contexto",
      "Não elimina necessidade de seleção crítica e método",
    ],
    integrityCheckpoint:
      "Ferramentas orientadas por literatura são apoio para orientação; a validação académica continua a depender de leitura, método e interpretação humana.",
    privacyCaution:
      "O principal cuidado aqui é não confundir conveniência com exaustividade nem inserir informação sensível de projetos ainda fechados.",
    workflow: [
      "Comece por uma pergunta clara e delimitada.",
      "Use os resultados para melhorar estratégia de busca e leitura.",
      "Feche com conferência manual e documentação das fontes usadas.",
    ],
    alternativeSlugs: ["elicit", "perplexity"],
    relatedToolkitSlug: "apoio-investigacao",
    relatedResourceSlug: "leituras-docentes-ia",
  },
  {
    slug: "dimensions",
    title: "Dimensions",
    description:
      "Plataforma útil para cruzar publicações, citações, projetos e pistas de financiamento num mesmo ambiente de exploração académica.",
    category: "apoio-investigacao",
    audiences: ["pesquisador", "docente", "instituicao"],
    tasks: ["structure-research", "verify-claims", "find-funding"],
    riskLevel: "Médio",
    featured: true,
    whatItIs:
      "Uma plataforma de descoberta académica que liga literatura, métricas, projetos e algumas camadas de financiamento. É mais útil para mapear terreno do que para decidir sozinho.",
    usefulFor: [
      "Mapear áreas de investigação e redes de publicação",
      "Explorar tendências de citação e contexto disciplinar",
      "Levantar pistas iniciais sobre programas e prioridades de financiamento",
    ],
    whoItMayHelp: [
      "Pesquisadores a posicionar projetos e propostas",
      "Docentes envolvidos em grupos de investigação",
      "Equipas institucionais que acompanham produção e oportunidades",
    ],
    goodAcademicUseCases: [
      "Cruzar literatura e grants antes de desenhar uma proposta",
      "Mapear temas, autores e financiadores ativos numa área",
      "Usar a plataforma como apoio exploratório antes de confirmar editais e critérios",
    ],
    poorUseCases: [
      "Tomar métricas como prova automática de qualidade",
      "Assumir que uma oportunidade encontrada já é adequada ao projeto",
      "Substituir leitura de edital, elegibilidade e requisitos formais por um resumo da plataforma",
    ],
    strengths: [
      "Liga literatura, impacto e contexto de financiamento",
      "Ajuda a perceber panorama de uma área com mais rapidez",
      "Pode apoiar planeamento inicial de propostas e parcerias",
    ],
    limitations: [
      "Cobertura e profundidade variam entre áreas e instituições",
      "Não substitui leitura direta do edital ou critérios do financiador",
      "Métricas e mapas exploratórios ainda exigem interpretação crítica",
    ],
    integrityCheckpoint:
      "Em financiamento e investigação, descobrir oportunidades é diferente de comprovar elegibilidade, mérito e adequação. A decisão continua humana.",
    privacyCaution:
      "Evite inserir informação sensível de propostas ainda fechadas, dados institucionais internos ou detalhes não públicos de consórcios e candidaturas.",
    workflow: [
      "Use a plataforma para mapear área, citações e pistas de financiamento.",
      "Cruze o resultado com leitura direta de fontes, editais e critérios formais.",
      "Volte ao toolkit de apoio à investigação para transformar descoberta em método.",
    ],
    alternativeSlugs: ["consensus", "scite"],
    relatedToolkitSlug: "apoio-investigacao",
    relatedResourceSlug: "checklist-prontidao-institucional",
  },
];

export function getToolBySlug(slug: string) {
  return tools.find((tool) => tool.slug === slug);
}
