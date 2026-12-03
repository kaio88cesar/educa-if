/* Autor: Kaio Cesar Pereira | Projeto: EducaIF | 02/12/2026 */
const CURSOS_EDUCAIF = [
  {
    id: 1,
    titulo: "Sistemas de Informação e UX Design",
    area: "Tecnologia",
    nivel: "Iniciante",
    preco: 249,
    cargaHoraria: "32 horas",
    instrutor: "Prof. Kaio Cesar Pereira",
    bioInstrutor: "Bacharel em Sistemas de Informação e especialista em arquitetura de produtos digitais e governança de TI.",
    resumo: "Explore a jornada de criação de um produto digital: entender pessoas, organizar informações e desenhar interfaces no Figma.",
    modulos: [
      { titulo: "Módulo 1: Fundamentos de Sistemas e Arquitetura", aulas: "Introdução aos sistemas de informação, requisitos de usuário e jornada digital." },
      { titulo: "Módulo 2: Pesquisa e Experiência do Usuário (UX)", aulas: "Entrevistas, personas, mapa de empatia e arquitetura da informação." },
      { titulo: "Módulo 3: Design de Interfaces (UI) e Guia de Estilos", aulas: "Tipografia, teoria das cores, grids responsivos e componentização no Figma." },
      { titulo: "Módulo 4: Prototipação e Projeto de Portfólio", aulas: "Fluxos interativos, testes de usabilidade e entrega final." }
    ]
  },
  {
    id: 2,
    titulo: "Desenvolvimento Web Front-End Moderno",
    area: "Tecnologia",
    nivel: "Intermediário",
    preco: 190,
    cargaHoraria: "40 horas",
    instrutor: "Profa. Mariana Alves",
    bioInstrutor: "Engenheira de Software Front-End com 8 anos de experiência em acessibilidade e performance web.",
    resumo: "Domine HTML5 semântico, CSS Grid, Flexbox e JavaScript moderno para construir aplicações responsivas do zero.",
    modulos: [
      { titulo: "Módulo 1: HTML5 Semântico e Acessibilidade", aulas: "Estruturação de documentos, formulários e boas práticas WCAG." },
      { titulo: "Módulo 2: CSS3 Avançado e Layouts Responsivos", aulas: "Variáveis CSS, Flexbox, CSS Grid e Media Queries." },
      { titulo: "Módulo 3: JavaScript ES6+ e Manipulação do DOM", aulas: "Eventos, filtros dinâmicos, LocalStorage e consumo de APIs." }
    ]
  },
  {
    id: 3,
    titulo: "Design de Produtos Digitais no Figma",
    area: "Design",
    nivel: "Iniciante",
    preco: 160,
    cargaHoraria: "24 horas",
    instrutor: "Prof. Lucas Andrade",
    bioInstrutor: "Product Designer sênior focado em Design Systems para plataformas educacionais.",
    resumo: "Aprenda a criar wireframes, guias de estilo e protótipos navegáveis profissionais utilizando o Figma.",
    modulos: [
      { titulo: "Módulo 1: Primeiros Passos e Auto Layout", aulas: "Frames, constraints, grids de 12 colunas e Auto Layout." },
      { titulo: "Módulo 2: Criação de Style Guides e Tokens", aulas: "Paletas semânticas, escalas tipográficas e bibliotecas de ícones." },
      { titulo: "Módulo 3: Prototipação Avançada e Handoff", aulas: "Animações inteligentes e exportação para desenvolvedores." }
    ]
  },
  {
    id: 4,
    titulo: "UI Design e Design Systems Escaláveis",
    area: "Design",
    nivel: "Intermediário",
    preco: 280,
    cargaHoraria: "36 horas",
    instrutor: "Profa. Camila Rocha",
    bioInstrutor: "Especialista em Design Ops e padronização visual de sistemas corporativos.",
    resumo: "Estruture componentes reutilizáveis, variantes e documentação técnica para equipes de produto.",
    modulos: [
      { titulo: "Módulo 1: Atomic Design na Prática", aulas: "Átomos, moléculas, organismos e templates." },
      { titulo: "Módulo 2: Variantes e Propriedades de Componentes", aulas: "Estados hover, active, disabled e responsividade." },
      { titulo: "Módulo 3: Governança e Documentação", aulas: "Versionamento e publicação de bibliotecas." }
    ]
  },
  {
    id: 5,
    titulo: "Gestão Pública e Planejamento Estratégico",
    area: "Negócios",
    nivel: "Iniciante",
    preco: 150,
    cargaHoraria: "28 horas",
    instrutor: "Prof. Kaio Cesar Pereira",
    bioInstrutor: "Técnico em Administração e Controlador Interno com experiência em auditoria e processos administrativos.",
    resumo: "Compreenda os pilares da administração moderna, indicadores de desempenho, controle interno e gestão por resultados.",
    modulos: [
      { titulo: "Módulo 1: Fundamentos da Administração e Planejamento", aulas: "Diagnóstico organizacional, matriz SWOT e definição de metas." },
      { titulo: "Módulo 2: Processos, Controles e Conformidade", aulas: "Mapeamento de fluxos, auditoria preventiva e gestão de riscos." },
      { titulo: "Módulo 3: Indicadores de Desempenho (KPIs)", aulas: "Monitoramento de resultados e tomada de decisão baseada em dados." }
    ]
  },
  {
    id: 6,
    titulo: "Empreendedorismo e Modelos de Negócios Digitais",
    area: "Negócios",
    nivel: "Intermediário",
    preco: 220,
    cargaHoraria: "30 horas",
    instrutor: "Prof. Rafael Mendes",
    bioInstrutor: "Consultor de startups e mentor de negócios digitais.",
    resumo: "Valide ideias, estruture seu Business Model Canvas e defina estratégias de precificação e aquisição de alunos.",
    modulos: [
      { titulo: "Módulo 1: Validação de Problema e Proposta de Valor", aulas: "Pesquisa de mercado e construção do MVP." },
      { titulo: "Módulo 2: Business Model Canvas e Finanças", aulas: "Fontes de receita, estrutura de custos e ponto de equilíbrio." },
      { titulo: "Módulo 3: Marketing Digital e Tração", aulas: "Funil de vendas, métricas de conversão e retenção." }
    ]
  }
];
