import fueltechCover from "@/assets/images/projects/fueltech.jpg";
import inventarioCover from "@/assets/images/projects/inventario.jpg";

export type ProjectLink = {
  label: string;
  href: string;
};

export type CaseStudySection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type TimelineEntry = {
  date: string;
  text: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  year: string;
  role: string;
  status: string;
  stack: string[];
  highlights: string[];
  cover?: string;
  /** Short label shown when there is no screenshot yet. */
  coverModules?: string[];
  accent: "blue" | "red" | "sky";
  featured?: boolean;
  links: ProjectLink[];
  disclaimer?: string;
  timeline?: TimelineEntry[];
  sections: CaseStudySection[];
};

/**
 * Ao adicionar um projeto, inclua também o slug em:
 *  - vercel.json  (rewrite /projetos/:slug(...) — senão a rota dá 404 em produção)
 *  - public/sitemap.xml
 */
export const projects: Project[] = [
  {
    slug: "inventario",
    title: "Sistema de Controle de Inventário",
    subtitle: "Gestão de ativos de TI de ponta a ponta",
    summary:
      "Sistema full stack que substitui planilhas no controle de equipamentos de TI: quem está com cada um, desde quando e em que estado, com histórico, auditoria, etiquetas com código de barras e termos em PDF. Está no ar com dados fictícios para qualquer pessoa testar.",
    year: "2026",
    role: "Full stack — modelagem, API, front-end, regras de negócio e deploy",
    status: "No ar",
    stack: [
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "JWT",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "React PDF",
      "Vercel",
      "Neon",
    ],
    highlights: [
      "Localizar: bipou a etiqueta com um leitor de código de barras, abriu a ficha do equipamento",
      "Rastreabilidade completa de equipamentos e movimentações, com auditoria de cada operação",
      "Termos de entrega, devolução e avaria gerados em PDF",
    ],
    cover: inventarioCover,
    accent: "blue",
    featured: true,
    links: [{ label: "Testar a demonstração", href: "https://inventario.gabrielboffr.dev" }],
    sections: [
      {
        title: "O problema",
        paragraphs: [
          "O controle de equipamentos de TI (notebooks, monitores, celulares, periféricos) era feito em planilhas. Na prática, isso significava dados duplicados, status desatualizado e nenhuma forma confiável de responder perguntas simples como “quem está com este notebook?” ou “quando esse monitor foi devolvido?”.",
        ],
        bullets: [
          "Planilhas manuais desorganizadas e difíceis de consultar",
          "Falta de rastreabilidade sobre quem possui cada equipamento",
          "Atribuições e devoluções lentas e propensas a erro",
          "Equipamentos perdidos ou não contabilizados",
        ],
      },
      {
        title: "A solução",
        paragraphs: [
          "Um BFF (Backend for Frontend) em NestJS + Prisma + PostgreSQL e uma interface em React que cobrem o ciclo de vida inteiro de um ativo: cadastro, atribuição a um colaborador, devolução, avaria e pedidos de compra.",
        ],
        bullets: [
          "Equipamentos com tipo, status, número de série, data de compra, preço e flag de compartilhável",
          "Colaboradores com departamento, unidade (matriz/filial) e histórico de equipamentos",
          "Movimentações (atribuído, devolvido, estragado) em linha do tempo por equipamento",
          "Pedidos de compra com relatório em PDF",
          "Termos de responsabilidade de entrega, devolução e avaria gerados no front com React PDF",
        ],
      },
      {
        title: "Regras de negócio que importam",
        paragraphs: [
          "O valor do sistema está em não deixar o dado ficar inconsistente. Por isso as movimentações seguem regras rígidas, validadas no back-end:",
        ],
        bullets: [
          "Datas de movimentação precisam ser sequenciais — nada pode ser registrado antes do último evento",
          "Apenas o último log de um equipamento pode ser editado ou removido",
          "Devolução ou avaria só são aceitas depois de uma atribuição",
          "Disponibilidade é validada antes de atribuir um equipamento",
        ],
      },
      {
        title: "Interface",
        paragraphs: [
          "A identidade visual nasceu do objeto central do sistema: a etiqueta de patrimônio. Cada equipamento ganha uma etiqueta com código de barras Code 39 gerado a partir do número de série, que aparece nas listas, na ficha e nos termos em PDF.",
        ],
        bullets: [
          "Navegação em formato de fichário: as seções são abas de pasta, e a aba aberta se funde com a página",
          "Localizar: um campo único encontra qualquer equipamento ou pessoa de qualquer tela; com um leitor de código de barras, bipar a etiqueta abre a ficha direto",
          "Fichas e formulários em painel lateral, histórico de cada equipamento em linha do tempo",
          "Responsivo, com navegação pelo teclado e foco sempre visível",
        ],
      },
      {
        title: "Arquitetura",
        paragraphs: [
          "Organizado por domínio (auth, equipment, collaborator, logs, orders, users, audit) seguindo Controller → Service → Repository → Prisma. DTOs com class-validator na entrada, autenticação JWT com Passport, senhas com bcrypt e rate limiting com @nestjs/throttler.",
          "A auditoria é transversal: um decorator marca as operações auditáveis e um interceptor registra quem fez o quê e quando, sem espalhar código de log pelos services.",
        ],
      },
      {
        title: "Demonstração",
        paragraphs: [
          "O sistema foi criado para uma empresa onde trabalhei e virou projeto pessoal. A versão publicada não tem nenhum dado da empresa original: usa uma base fictícia, recriada todo dia, que qualquer pessoa pode alterar à vontade.",
        ],
        bullets: [
          "Três perfis de acesso para testar: administrador, operador e visualizador",
          "Front e API publicados na Vercel, com banco PostgreSQL no Neon",
          "As migrations rodam a cada deploy, e um agendamento diário restaura os dados de demonstração",
        ],
      },
    ],
  },
  {
    slug: "fueltech",
    title: "Autódromo FuelTech — conceito",
    subtitle: "Proposta apresentada ao fundador da FuelTech, Anderson Dick",
    summary:
      "Meu primeiro projeto com contato real com o cliente: uma página inicial conceitual para o Autódromo FuelTech (Velopark), criada a convite do Anderson Dick, fundador da FuelTech, e entregue a ele para validação.",
    year: "2026",
    role: "Design e desenvolvimento front-end",
    status: "Conceito entregue",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Motion", "Vercel"],
    highlights: [
      "Identidade visual inspirada em telemetria e pista",
      "Seções de experiências, galeria, eventos e CTA de ingressos",
      "Contato direto com Anderson Dick, do convite à entrega",
    ],
    cover: fueltechCover,
    accent: "red",
    links: [{ label: "Ver conceito no ar", href: "https://fueltech.gabrielboffr.dev/" }],
    disclaimer:
      "Projeto conceitual e não-oficial, sem vínculo com a FuelTech ou com o Autódromo FuelTech. Foi desenvolvido como amostra, a convite de Anderson Dick, para validação. Marcas e imagens pertencem aos seus respectivos donos: algumas fotos são minhas e outras foram encontradas na internet, sem identificação de autoria. Nenhum uso comercial.",
    timeline: [
      {
        date: "06/abr/2026",
        text: "Procurando ingressos para um evento, decidi propor um site novo. Mandei mensagem para o Anderson Dick, que respondeu, sugeriu formalizar pelo e-mail de contato do autódromo e me incentivou a fazer uma amostra.",
      },
      {
        date: "14/abr/2026",
        text: "Início do projeto: referências, identidade visual e estrutura das seções.",
      },
      {
        date: "17/mai/2026",
        text: "Entrega da página inicial conceitual, publicada em fueltech.gabrielboffr.dev, com aviso explícito de que se trata de um conceito para estudo e demonstração.",
      },
      {
        date: "10/jun/2026",
        text: "Follow-up com o Anderson para colher o feedback sobre a proposta.",
      },
    ],
    sections: [
      {
        title: "Contexto",
        paragraphs: [
          "Sou fã da FuelTech e do automobilismo. Ao procurar ingressos para um evento no autódromo, senti que o site não transmitia a energia da pista. Em vez de só pensar nisso, resolvi agir: escrevi para o Anderson Dick perguntando se poderia desenvolver uma proposta.",
          "Ele respondeu pessoalmente, orientou a formalizar pelo canal oficial do autódromo e me incentivou a fazer uma amostra. Ter o fundador da FuelTech abrindo espaço para um dev em formação apresentar uma ideia foi o empurrão que eu precisava — e virou meu primeiro projeto de verdade.",
        ],
      },
      {
        title: "Proposta",
        paragraphs: [
          "Uma página inicial que parecesse parte do autódromo, não um site institucional genérico: fundo escuro, vermelho FuelTech, tipografia de corrida e elementos que lembram telemetria e traçado de pista.",
        ],
        bullets: [
          "Hero de impacto com chamadas para eventos e para conhecer o autódromo",
          "Experiências (Track Day, Drift e outras) apresentadas como desafios ao visitante",
          "Números do complexo, galeria, agenda de eventos e CTA final para ingressos",
        ],
      },
      {
        title: "Decisões técnicas",
        bullets: [
          "Conteúdo separado dos componentes (um único arquivo de dados tipado), facilitando trocar textos, eventos e imagens",
          "Componentes reutilizáveis para animação de entrada, rótulos de seção e slots de imagem",
          "Animações com Motion e estilização com Tailwind CSS v4",
          "Deploy na Vercel com Vercel Analytics para medir visitas durante a avaliação",
        ],
      },
      {
        title: "Resultado e aprendizados",
        paragraphs: [
          "Entreguei a página inicial ao Anderson e fiz o follow-up. O projeto não seguiu para produção, mas cumpriu o que eu queria: tirei uma ideia do papel, apresentei a quem decide e aprendi o ciclo completo de um projeto com cliente real — do primeiro contato à entrega.",
        ],
        bullets: [
          "Tomar iniciativa abre portas: uma mensagem direta virou uma conversa real com o fundador da FuelTech",
          "Conciliar faculdade e projeto me ensinou a planejar o escopo e comunicar prazos com o cliente",
          "Formalizar pelo canal oficial desde o início dá mais chance de a proposta chegar a quem decide",
          "Ter conteúdo real (fotos licenciadas, dados de eventos) faz tanta diferença quanto o código",
        ],
      },
    ],
  },
];

export const getProject = (slug: string | undefined) =>
  projects.find((project) => project.slug === slug);
