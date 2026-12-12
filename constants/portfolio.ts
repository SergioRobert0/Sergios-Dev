import {
  Code2,
  Database,
  GitBranch,
  Headphones,
  Laptop,
  Layers,
  MonitorCog,
  Server,
  ShieldCheck,
  Smartphone,
  TestTube2,
  Users,
} from "lucide-react";

import type {
  Certificate,
  NavItem,
  Project,
  SkillCategory,
  Stat,
  TimelineItem,
} from "@/types/portfolio";

export const siteUrl = "https://sergios-dev.vercel.app";

export const profile = {
  name: "Sérgio Roberto de Oliveira Loyola",
  role: "Desenvolvedor de Software Júnior | Web, Mobile e Full Stack",
  location: "Teresina – PI",
  email: "sergiorbt12@gmail.com",
  phone: "(86) 99514-4549",
  github: "https://github.com/SergioRobert0",
  githubLabel: "github.com/SergioRobert0",
  linkedin:
    "https://www.linkedin.com/in/s%C3%A9rgio-roberto-oliveira-loyola-420b86255/",
  linkedinLabel: "linkedin.com/in/sérgio-roberto-oliveira-loyola-420b86255",
  image: "/assets/perfil_sergio.jpeg",
  summary:
    "Desenvolvo aplicações web, mobile e desktop com React, Next.js, TypeScript, Flutter e Dart. Meus projetos incluem APIs, autenticação, persistência de dados e testes automatizados. Estudo Ciência da Computação e tenho formação técnica em Desenvolvimento de Sistemas.",
};

export const navItems: NavItem[] = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Projetos", href: "#projetos" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Habilidades", href: "#habilidades" },
  { label: "Currículo", href: "#curriculo" },
  { label: "Contato", href: "#contato" },
];

export const stats: Stat[] = [
  { label: "Áreas de atuação", value: 3 },
  { label: "Experiências", value: 3 },
  { label: "Formações", value: 3 },
  { label: "Projetos no GitHub", value: 10, suffix: "+" },
];

export const projects: Project[] = [
  {
    title: "PsicoGestão",
    slug: "psicogestao",
    description:
      "Aplicativo desktop para gestão psicopedagógica com APIs locais, prontuários e relatórios PDF/DOCX/XLSX. Estruturei migrações SQLite, validação de anexos e backups criptografados com verificação de integridade e restauração. O banco ativo ainda requer criptografia em repouso.",
    image: "/assets/project-psicogestao.svg",
    images: [],
    technologies: ["Next.js", "TypeScript", "Electron", "SQLite", "Prisma", "Testes"],
    github: "https://github.com/SergioRobert0/psicogestao",
    demo: "",
  },
  {
    title: "Ajudaqui",
    slug: "ajudaqui",
    description:
      "Sistema web de chamados com dashboards administrativos, filtros e gerenciamento de usuários. Implementei autenticação por credenciais, proteção de rotas por perfil, validação de formulários e persistência em PostgreSQL com Prisma.",
    image: "/assets/project-ajudaaqui.svg",
    images: [],
    technologies: ["Next.js", "TypeScript", "NextAuth", "Prisma", "PostgreSQL"],
    github: "https://github.com/SergioRobert0/Ajudaqui",
    demo: "",
  },
  {
    title: "ProTech",
    slug: "protech",
    description:
      "Aplicativo Flutter de ensino de programação com trilhas, quizzes e gamificação por XP. Desenvolvi atividades com execução didática de Python, estado com BLoC/Cubit, persistência local e notificações Firebase. Inclui testes de regras e fluxos de interface.",
    image: "/assets/protech.png",
    images: ["/assets/project-protech-dashboard.svg", "/assets/project-protech-mobile.svg"],
    technologies: ["Flutter", "Dart", "BLoC/Cubit", "Hive", "Firebase Messaging"],
    github: "https://github.com/SergioRobert0/ProTech-CTU",
    demo: "",
  },
  {
    title: "LoveInLoop",
    slug: "loveinloop",
    description:
      "Plataforma full stack de presentes digitais com autenticação Auth.js, fotos, rascunhos e Prisma/PostgreSQL. Integrei checkout Mercado Pago e um webhook que valida assinatura e valores antes de atualizar o pagamento e a publicação em transação.",
    image: "/assets/loveinloopprojeto.png",
    imageFit: "contain",
    images: [
      "/assets/project-loveinloop-mobile.svg",
      "/assets/project-loveinloop-flow.svg",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Prisma", "PostgreSQL", "Mercado Pago"],
    github: "https://github.com/SergioRobert0/web-loveinloop",
    privateCode: true,
    demo: "",
  },
  {
    title: "Conecta Condomínio",
    slug: "conecta-condominio",
    description:
      "Aplicativo Flutter de gestão condominial com painel do síndico, solicitações, avisos e cache local para consultas offline. Integração com Supabase e políticas de acesso em fase de homologação.",
    image: "/assets/project-conecta.svg",
    images: [],
    technologies: ["Flutter", "Dart", "Supabase", "Cache offline"],
    demo: "",
  },
  {
    title: "PontoCerto",
    slug: "ponto-certo",
    description:
      "Aplicativo Flutter de registro de ponto com fluxos de funcionário e gestor. Implementei regras de jornada, cálculo de horas, persistência local, PIN com hash e bloqueio após tentativas inválidas, com testes automatizados dessas regras.",
    image: "/assets/project-pontocerto.svg",
    images: [],
    technologies: ["Flutter", "Dart", "SharedPreferences", "Testes"],
    github: "https://github.com/SergioRobert0/Ponto-Certo",
    demo: "",
  },
  {
    title: "Monstros & Tesouros",
    slug: "monstros-e-tesouros",
    description:
      "Motor de jogo em Godot 4 com domínio, regras e aplicação separados. Implementa estados de partida, validação de ações e agente heurístico inicial. Possui testes unitários, testes de integração e estrutura de simulação headless em desenvolvimento.",
    image: "/assets/project-monstros.svg",
    images: [],
    technologies: ["Godot 4", "GDScript", "Arquitetura em camadas", "JSON", "Testes"],
    github: "https://github.com/SergioRobert0/Monstros-e-Tesouros-F-service-",
    demo: "",
  },
];

export const resumeProjects = [
  {
    title: "PsicoGestão",
    concept: "Aplicativo desktop com APIs locais, prontuários, relatórios PDF/DOCX/XLSX, backups criptografados e testes automatizados.",
    technologies: "Next.js · Electron · TypeScript · SQLite · Prisma",
  },
  {
    title: "Ajudaqui",
    concept: "Gestão web de chamados com autenticação por perfil, rotas protegidas, dashboards, validação e banco relacional.",
    technologies: "Next.js · React · TypeScript · NextAuth · Prisma · PostgreSQL",
  },
  {
    title: "ProTech",
    concept: "App educacional com quizzes, gamificação, progresso, persistência local e notificações.",
    technologies: "Flutter · Dart · BLoC/Cubit · Hive · Firebase Messaging",
  },
  {
    title: "LoveInLoop",
    concept: "Plataforma full stack com autenticação, Prisma/PostgreSQL e integração de pagamentos via webhook validado.",
    technologies: "Next.js · React · TypeScript · Prisma · PostgreSQL · Mercado Pago",
  },
  {
    title: "Conecta Condomínio",
    concept: "App de gestão condominial com solicitações, avisos e cache offline. Integração Supabase em homologação.",
    technologies: "Flutter · Dart · Supabase · Cache offline",
  },
  {
    title: "PontoCerto",
    concept: "Registro de jornada com fluxos de funcionário e gestor, PIN com hash, bloqueio após tentativas inválidas e testes.",
    technologies: "Flutter · Dart · SharedPreferences · Testes",
  },
  {
    title: "Monstros & Tesouros",
    concept: "Motor de jogo em camadas com regras, IA heurística, testes automatizados e simulador headless em desenvolvimento.",
    technologies: "Godot 4 · GDScript · JSON · Testes",
  },
];

export const timeline: TimelineItem[] = [
  {
    title: "Helpdesk e Suporte de TI",
    company: "Secretaria da Agricultura Familiar — SAF · Teresina – PI",
    date: "10/2024 – 10/2026",
    description:
      "Atendimento de chamados de TI presencial e remoto, suporte e orientação a usuários, resolução de problemas em computadores, sistemas, equipamentos e periféricos, além de instalação e configuração de programas e dispositivos.",
    technologies: ["Helpdesk", "Suporte remoto", "Hardware", "Software"],
  },
  {
    title: "Triador e Técnico em Informática",
    company: "Instituto Nacional do Seguro Social — INSS · Campo Maior – PI",
    date: "2021 – 2022 · Estágio remunerado",
    description:
      "Atendimento e triagem de usuários, suporte básico de informática, orientação e encaminhamento de demandas, com apoio às rotinas administrativas e tecnológicas da instituição.",
    technologies: ["Atendimento", "Triagem", "Suporte técnico", "Rotinas administrativas"],
  },
  {
    title: "Sonoplasta",
    company: "Programa Viva Gonzagão — Rádio Verdes Campos SAT · Campo Maior – PI",
    date: "2020 – 2021",
    description:
      "Operação e organização de recursos de áudio, apoio técnico durante a programação e preparação de conteúdos sonoros.",
    technologies: ["Áudio", "Operação técnica", "Organização"],
  },
  {
    title: "Bacharelado em Ciência da Computação",
    company: "Universidade Estadual do Piauí — UESPI",
    date: "Conclusão prevista: 2028.1",
    description:
      "Formação superior em andamento, voltada aos fundamentos da computação e ao desenvolvimento de soluções tecnológicas.",
    technologies: ["Computação", "Programação", "Sistemas"],
  },
  {
    title: "Técnico em Desenvolvimento de Sistemas",
    company: "Instituto Federal do Piauí — IFPI",
    date: "Conclusão: 2023.1",
    description:
      "Formação técnica voltada ao desenvolvimento de sistemas e às práticas de tecnologia da informação.",
    technologies: ["Desenvolvimento de sistemas", "Tecnologia da informação"],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Front-end web",
    skills: [
      { name: "React e Next.js", icon: Code2, evidence: "PsicoGestão · Ajudaqui", evidenceUrl: "https://github.com/SergioRobert0/Ajudaqui" },
      { name: "TypeScript e JavaScript", icon: Laptop, evidence: "PsicoGestão · Ajudaqui", evidenceUrl: "https://github.com/SergioRobert0/psicogestao" },
      { name: "Componentes e interfaces responsivas", icon: Layers, evidence: "Ajudaqui · Portfólio", evidenceUrl: "https://github.com/SergioRobert0/Ajudaqui" },
    ],
  },
  {
    title: "Back-end e dados",
    skills: [
      { name: "APIs e integrações HTTP", icon: Server, evidence: "Ajudaqui · PsicoGestão", evidenceUrl: "https://github.com/SergioRobert0/Ajudaqui" },
      { name: "Prisma, PostgreSQL e SQLite", icon: Database, evidence: "Ajudaqui · PsicoGestão", evidenceUrl: "https://github.com/SergioRobert0/psicogestao" },
      { name: "Autenticação e autorização", icon: ShieldCheck, evidence: "Ajudaqui", evidenceUrl: "https://github.com/SergioRobert0/Ajudaqui" },
    ],
  },
  {
    title: "Mobile e qualidade",
    skills: [
      { name: "Flutter e Dart", icon: Smartphone, evidence: "ProTech · PontoCerto", evidenceUrl: "https://github.com/SergioRobert0/ProTech-CTU" },
      { name: "Gerenciamento de estado e cache", icon: Layers, evidence: "ProTech · PontoCerto", evidenceUrl: "https://github.com/SergioRobert0/Ponto-Certo" },
      { name: "Testes automatizados e Git", icon: TestTube2, evidence: "PsicoGestão · ProTech · PontoCerto", evidenceUrl: "https://github.com/SergioRobert0/psicogestao" },
    ],
  },
  {
    title: "Experiência complementar",
    skills: [
      { name: "Helpdesk e suporte remoto", icon: Headphones },
      { name: "Diagnóstico e resolução de problemas", icon: MonitorCog },
      { name: "Atendimento e comunicação", icon: Users },
      { name: "Documentação de processos técnicos", icon: GitBranch },
    ],
  },
];

export const certificates: Certificate[] = [
  {
    title: "Atendimento ao Público",
    institution: "Fundação Bradesco",
    hours: "Curso complementar",
    year: "Concluído",
    image: "/assets/fundacaobradesco.png",
    url: "#contato",
  },
  {
    title: "Tecnologia da Informação e Comunicação",
    institution: "SENAI São Paulo",
    hours: "Curso complementar",
    year: "Concluído",
    image: "/assets/senaisp.png",
    url: "#contato",
  },
  {
    title: "Análise de Dados e Modelagem Estatística com a Linguagem R",
    institution: "Universidade Estadual do Piauí — UESPI",
    hours: "Formação complementar",
    year: "2026",
    image: "/assets/ANALISE DE DADOS.png",
    url: "#contato",
  },
];

export const techStack = [
  "React", "Next.js", "TypeScript", "JavaScript", "Flutter", "Dart",
  "APIs REST", "Prisma", "PostgreSQL", "SQLite", "Auth.js",
  "Firebase Messaging", "Electron", "Testes automatizados", "Git/GitHub",
];
