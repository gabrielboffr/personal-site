import fueltechCover from "@/assets/images/projects/fueltech.jpg";
import gaguinhoCover from "@/assets/images/projects/gaguinho.jpg";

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
      "Sistema full stack que substitui planilhas manuais no controle de equipamentos: quem tem o quê, desde quando, em que estado — com histórico, auditoria e termos em PDF gerados automaticamente.",
    year: "2026",
    role: "Full stack — modelagem, API, front-end e regras de negócio",
    status: "Em evolução",
    stack: [
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "JWT",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "React PDF",
    ],
    highlights: [
      "Rastreabilidade completa de equipamentos e movimentações",
      "Auditoria de todas as operações via decorator + interceptor",
      "Termos de entrega, devolução e avaria gerados em PDF",
    ],
    coverModules: [
      "Equipamentos",
      "Colaboradores",
      "Movimentações",
      "Pedidos",
      "Auditoria",
      "Termos PDF",
    ],
    accent: "blue",
    featured: true,
    links: [],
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
        title: "Arquitetura",
        paragraphs: [
          "Organizado por domínio (auth, equipment, collaborator, logs, orders, users, audit) seguindo Controller → Service → Repository → Prisma. DTOs com class-validator na entrada, autenticação JWT com Passport, senhas com bcrypt e rate limiting com @nestjs/throttler.",
          "A auditoria é transversal: um decorator marca as operações auditáveis e um interceptor registra quem fez o quê e quando, sem espalhar código de log pelos services.",
        ],
      },
    ],
  },
  {
    slug: "fueltech",
    title: "Autódromo FuelTech — conceito",
    subtitle: "Proposta de redesign apresentada a Anderson Dick",
    summary:
      "Página inicial conceitual para o Autódromo FuelTech (Velopark), feita como amostra a convite do Anderson Dick para validação. Não avançou — mas foi do primeiro contato à entrega.",
    year: "2026",
    role: "Design e desenvolvimento front-end",
    status: "Conceito entregue · não avançou",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Motion", "Vercel"],
    highlights: [
      "Identidade visual inspirada em telemetria e pista",
      "Seções de experiências, galeria, eventos e CTA de ingressos",
      "Do primeiro contato à entrega em ~6 semanas",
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
        text: "Follow-up pedindo feedback. Até hoje o projeto não seguiu adiante.",
      },
    ],
    sections: [
      {
        title: "Contexto",
        paragraphs: [
          "Sou fã da FuelTech e do automobilismo. Ao procurar ingressos para um evento no autódromo, senti que o site não transmitia a energia da pista. Em vez de só pensar nisso, resolvi agir: escrevi para o Anderson Dick perguntando se poderia desenvolver uma proposta.",
          "Ele respondeu, orientou a formalizar pelo canal oficial de contato do autódromo e incentivou que eu fizesse uma amostra. Foi o empurrão que eu precisava.",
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
          "Entreguei a página inicial e fiz o follow-up, mas o projeto não avançou. Mesmo assim, foi um dos trabalhos que mais me ensinou — justamente por ter saído do papel.",
        ],
        bullets: [
          "Tomar iniciativa abre portas: uma mensagem direta virou uma conversa real",
          "Prazo combinado importa: o período de provas atrasou a entrega, e eu deveria ter comunicado antes",
          "Formalizar pelo canal oficial desde o início dá mais chance de a proposta chegar a quem decide",
          "Ter conteúdo real (fotos licenciadas, dados de eventos) faz tanta diferença quanto o código",
        ],
      },
    ],
  },
  {
    slug: "gaguinho",
    title: "Posto de Molas Gaguinho",
    subtitle: "Redesign de landing page para oficina de caminhões",
    summary:
      "Redesign da landing page de uma oficina familiar de Três Cachoeiras (RS), fundada em 1993: identidade alinhada à marca, contato direto por WhatsApp, SEO local e imagens 52% mais leves.",
    year: "2026",
    role: "Design e desenvolvimento",
    status: "Redesign concluído",
    stack: ["HTML", "CSS", "JavaScript", "Schema.org", "SEO local"],
    highlights: [
      "Paleta e transições derivadas do próprio logo",
      "WhatsApp por serviço com mensagem pré-preenchida",
      "Imagens otimizadas: 4,4 MB → 2,1 MB",
    ],
    cover: gaguinhoCover,
    accent: "sky",
    links: [],
    sections: [
      {
        title: "Ponto de partida",
        paragraphs: [
          "A página original era um arquivo único, com imagens puxadas de uma instalação antiga de WordPress (banners de quase 750 KB cada, sem dimensões definidas), contraste baixo e um botão “Como chegar” invisível. A primeira coisa que fiz foi salvar essa versão como linha de base, para comparar e poder voltar atrás.",
        ],
      },
      {
        title: "O que mudou",
        bullets: [
          "Paleta realinhada com o logo (azul royal, azul noite, azul céu e branco) e uma transição entre seções inspirada nas lâminas de mola do logo",
          "Archivo como única família tipográfica, com larguras condensadas nos títulos",
          "Nova ordem: serviços primeiro, depois oficina, história, galeria de trabalhos e contato",
          "Foto real da fachada no hero, status de funcionamento ao vivo e nota do Google",
          "Link de WhatsApp por serviço, já com mensagem pré-preenchida",
          "Bloco de contato com mapa, rota, horários e FAQ curto",
        ],
      },
      {
        title: "Qualidade",
        bullets: [
          "Acessibilidade: skip link, links rotulados, foco visível, contraste AA e respeito a reduced motion",
          "SEO local com dados estruturados AutoRepair, horários de funcionamento e Open Graph",
          "Imagens hospedadas localmente, com variantes responsivas: de 4,4 MB para 2,1 MB",
          "Código separado em HTML, CSS e JS, sem framework — o mais leve possível para quem acessa do celular na estrada",
        ],
      },
    ],
  },
];

export const getProject = (slug: string | undefined) =>
  projects.find((project) => project.slug === slug);
