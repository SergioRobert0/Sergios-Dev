"use client";

import { Download } from "lucide-react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/button";
import { profile, siteUrl } from "@/constants/portfolio";

const experiences = [
  ["Helpdesk e Suporte de TI", "Secretaria da Agricultura Familiar — SAF | Teresina–PI | 10/2024 – 10/2026", "Atendimento presencial e remoto, orientação a usuários, solução de problemas em computadores, sistemas e periféricos; instalação e configuração de programas e equipamentos."],
  ["Triador e Técnico em Informática", "INSS | Campo Maior–PI | 2021 – 2022", "Atendimento, triagem e encaminhamento de demandas; suporte básico a equipamentos e orientação de usuários."],
  ["Sonoplasta", "Rádio Verdes Campos SAT | Campo Maior–PI | 2020 – 2021", "Operação de áudio, suporte durante a programação e preparação de conteúdos sonoros."],
] as const;
const projects = [
  ["PROTECH", "Aplicativo de ensino de lógica com quizzes, gamificação e recursos Android.", "Flutter · Dart · BLoC/Cubit · Clean Architecture"],
  ["LOVEINLOOP", "Plataforma de presentes virtuais com mídia, publicação e pagamentos.", "Next.js · React · TypeScript · Prisma · PostgreSQL"],
  ["CONECTA CONDOMÍNIO", "Aplicativo de gestão com solicitações, avisos, cache e funcionalidades offline.", "Flutter · Dart · Arquitetura em camadas"],
  ["CLÍNICA MÉDICA", "Sistema acadêmico de organização de rotinas de uma clínica.", "Ruby · Ruby on Rails · MVC"],
] as const;

export function ResumeDownloadButton() { return <ResumeGenerator compact />; }

export function ResumeGenerator({ compact = false }: { compact?: boolean }) {
  const downloadPdf = () => window.print();
  return <>
    {compact ? <Button type="button" onClick={downloadPdf} className="h-12 rounded-full bg-brand px-6 text-background hover:bg-hover" aria-label="Baixar currículo em PDF"><Download className="mr-2 h-4 w-4" />Baixar Currículo</Button> :
      <div className="grid gap-8 border border-line bg-card p-6 sm:p-8 lg:grid-cols-[1fr_0.55fr] lg:items-center"><div><p className="font-mono text-xs uppercase tracking-[0.28em] text-brand">Currículo em PDF</p><h2 className="mt-4 font-heading text-5xl uppercase leading-none sm:text-8xl">Um currículo A4, pronto para empresas.</h2><p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">Experiência, formação, competências e projetos de programação organizados em uma página profissional.</p></div><Button type="button" onClick={downloadPdf} className="h-14 rounded-full bg-brand px-7 text-base text-background hover:bg-hover" aria-label="Baixar currículo em PDF"><Download className="mr-2 h-5 w-5" />Baixar Currículo</Button></div>}
    {!compact && typeof document !== "undefined" && createPortal(
      <div className="resume-screen-preview"><ResumeDocument /></div>,
      document.body,
    )}
  </>;
}

export function ResumeDocument() {
  return <article className="resume-print-root">
    <header className="resume-header"><p className="resume-eyebrow">CURRÍCULO PROFISSIONAL</p><h1>SÉRGIO ROBERTO DE OLIVEIRA LOYOLA</h1><p className="resume-role">DESENVOLVIMENTO DE SOFTWARE • SUPORTE DE TI</p><div className="resume-blue-rule" /><div className="resume-contacts"><span>Teresina, PI</span><a href={`mailto:${profile.email}`}>{profile.email}</a><a href={profile.github}>github.com/SergioRobert0</a><a href={`tel:${profile.phone.replace(/\D/g, "")}`}>{profile.phone}</a><a href={siteUrl}>{siteUrl.replace(/^https?:\/\//, "")}</a><a href={profile.linkedin}>LinkedIn: Sérgio Roberto Oliveira Loyola</a></div></header>
    <div className="resume-columns"><main><ResumeSection title="Perfil profissional"><p>Estudante de Ciência da Computação e técnico em Desenvolvimento de Sistemas, com experiência em suporte técnico, helpdesk presencial e remoto, atendimento ao público e desenvolvimento de aplicações web e mobile.</p></ResumeSection><ResumeSection title="Experiência profissional">{experiences.map(([title, meta, description]) => <ResumeItem key={title} title={title} meta={meta} description={description} />)}</ResumeSection><ResumeSection title="Projetos de programação">{projects.map(([title, description, technologies]) => <ResumeItem key={title} title={title} description={description} technologies={technologies} />)}</ResumeSection></main>
    <aside><ResumeSection title="Competências"><ResumeItem title="DESENVOLVIMENTO" description="Flutter · Dart · React · Next.js · TypeScript · Python · Ruby on Rails" /><ResumeItem title="SUPORTE DE TI" description="Helpdesk · Suporte remoto e presencial · Configuração de computadores · Atendimento a usuários" /><ResumeItem title="FERRAMENTAS" description="Git/GitHub · PostgreSQL · Prisma · Microsoft Word e Excel · Adobe Photoshop" /></ResumeSection><ResumeSection title="Formação acadêmica"><ResumeItem title="Bacharelado em Ciência da Computação" meta="UESPI · Conclusão prevista: 2028.1" /><ResumeItem title="Técnico em Desenvolvimento de Sistemas" meta="IFPI · Conclusão: 2023.1" /><ResumeItem title="Ensino Médio" meta="Patronato Nossa Senhora de Lourdes · 2021" /></ResumeSection><ResumeSection title="Áreas de interesse"><div className="resume-interests"><p>Desenvolvimento Web e Mobile</p><p>Engenharia de Software</p><p>Machine Learning</p><p>Suporte e infraestrutura</p></div></ResumeSection></aside></div>
  </article>;
}
function ResumeSection({ title, children }: { title: string; children: React.ReactNode }) { return <section className="resume-section"><h2>{title}</h2><div className="resume-section-content">{children}</div></section>; }
function ResumeItem({ title, meta, description, technologies }: { title: string; meta?: string; description?: string; technologies?: string }) { return <div className="resume-item"><h3>{title}</h3>{meta && <p className="resume-meta">{meta}</p>}{description && <p>{description}</p>}{technologies && <p className="resume-technologies">{technologies}</p>}</div>; }
