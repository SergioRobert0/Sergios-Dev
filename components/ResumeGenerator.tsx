"use client";

import { Download, Printer } from "lucide-react";
import { createPortal } from "react-dom";
import { Button, buttonVariants } from "@/components/ui/button";
import { profile, resumeProjects, siteUrl } from "@/constants/portfolio";

const resumePdfPath = "/curriculo-sergio-roberto-loyola.pdf";

const experiences = [
  ["Helpdesk e Suporte de TI", "Secretaria da Agricultura Familiar — SAF | Teresina–PI | 10/2024 – 10/2026", "Atendimento presencial e remoto, orientação a usuários, solução de problemas em computadores, sistemas e periféricos; instalação e configuração de programas e equipamentos."],
  ["Triador e Técnico em Informática", "INSS | Campo Maior–PI | 2021 – 2022", "Atendimento, triagem e encaminhamento de demandas; suporte básico a equipamentos e orientação de usuários."],
  ["Sonoplasta", "Rádio Verdes Campos SAT | Campo Maior–PI | 2020 – 2021", "Operação de áudio, suporte durante a programação e preparação de conteúdos sonoros."],
] as const;
export function ResumeDownloadButton() { return <ResumeGenerator compact />; }

export function ResumeGenerator({ compact = false }: { compact?: boolean }) {
  return <>
    {compact ? <a href={resumePdfPath} download className={buttonVariants({ className: "h-12 rounded-full bg-brand px-6 text-background hover:bg-hover" })} aria-label="Baixar currículo em PDF"><Download className="mr-2 h-4 w-4" />Baixar Currículo</a> :
      <div className="grid gap-8 border border-line bg-card p-6 sm:p-8 lg:grid-cols-[1fr_0.55fr] lg:items-center"><div><p className="font-mono text-xs uppercase tracking-[0.28em] text-brand">Currículo em PDF</p><h2 className="mt-4 font-heading text-5xl uppercase leading-none sm:text-8xl">Experiência prática em desenvolvimento.</h2><p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">Projetos web e mobile, competências técnicas, formação e experiências profissionais em formato A4.</p></div><div className="flex flex-col items-start gap-3"><a href={resumePdfPath} download className={buttonVariants({ className: "h-14 rounded-full bg-brand px-7 text-base text-background hover:bg-hover" })} aria-label="Baixar currículo em PDF"><Download className="mr-2 h-5 w-5" />Baixar Currículo</a><Button type="button" variant="ghost" onClick={() => window.print()} className="rounded-full text-muted-foreground" aria-label="Imprimir currículo"><Printer className="mr-2 h-4 w-4" />Imprimir currículo</Button></div></div>}
    {!compact && typeof document !== "undefined" && createPortal(
      <div className="resume-screen-preview"><ResumeDocument /></div>,
      document.body,
    )}
  </>;
}

export function ResumeDocument() {
  return <article className="resume-print-root">
    <header className="resume-header"><p className="resume-eyebrow">CURRÍCULO PROFISSIONAL</p><h1>SÉRGIO ROBERTO DE OLIVEIRA LOYOLA</h1><p className="resume-role">DESENVOLVEDOR DE SOFTWARE JÚNIOR | WEB • MOBILE • FULL STACK</p><div className="resume-blue-rule" /><div className="resume-contacts"><span>Teresina, PI</span><a href={`mailto:${profile.email}`}>{profile.email}</a><a href={profile.github}>github.com/SergioRobert0</a><a href={`tel:${profile.phone.replace(/\D/g, "")}`}>{profile.phone}</a><a href={siteUrl}>{siteUrl.replace(/^https?:\/\//, "")}</a><a href={profile.linkedin}>LinkedIn: Sérgio Roberto Oliveira Loyola</a></div></header>
    <div className="resume-columns"><main><ResumeSection title="Perfil profissional"><p>Estudante de Ciência da Computação e técnico em Desenvolvimento de Sistemas. Desenvolvo aplicações web, mobile e desktop com React, Next.js, TypeScript e Flutter, incluindo APIs, autenticação, bancos de dados e testes. Experiência complementar em suporte de TI.</p></ResumeSection><ResumeSection title="Projetos de software">{resumeProjects.map((project) => <ResumeItem key={project.title} title={project.title} description={project.concept} technologies={project.technologies} />)}</ResumeSection><ResumeSection title="Experiência profissional">{experiences.map(([title, meta, description]) => <ResumeItem key={title} title={title} meta={meta} description={description} />)}</ResumeSection></main>
    <aside><ResumeSection title="Competências técnicas"><ResumeItem title="WEB" description="React · Next.js · TypeScript · JavaScript" /><ResumeItem title="MOBILE E DESKTOP" description="Flutter · Dart · Electron · Godot/GDScript" /><ResumeItem title="BACK-END E DADOS" description="APIs REST · Auth.js/NextAuth · Prisma · PostgreSQL · SQLite · Supabase" /><ResumeItem title="QUALIDADE" description="Git/GitHub · Testes automatizados · Arquitetura em camadas · Validação de dados" /><ResumeItem title="SUPORTE DE TI" description="Helpdesk · Diagnóstico técnico · Atendimento a usuários" /></ResumeSection><ResumeSection title="Formação acadêmica"><ResumeItem title="Bacharelado em Ciência da Computação" meta="UESPI · Conclusão prevista: 2028.1" /><ResumeItem title="Técnico em Desenvolvimento de Sistemas" meta="IFPI · Conclusão: 2023.1" /><ResumeItem title="Ensino Médio" meta="Patronato Nossa Senhora de Lourdes · 2021" /></ResumeSection><ResumeSection title="Áreas de interesse"><div className="resume-interests"><p>Desenvolvimento Web Full Stack</p><p>Desenvolvimento Mobile</p><p>Engenharia de Software</p></div></ResumeSection></aside></div>
  </article>;
}
function ResumeSection({ title, children }: { title: string; children: React.ReactNode }) { return <section className="resume-section"><h2>{title}</h2><div className="resume-section-content">{children}</div></section>; }
function ResumeItem({ title, meta, description, technologies }: { title: string; meta?: string; description?: string; technologies?: string }) { return <div className="resume-item"><h3>{title}</h3>{meta && <p className="resume-meta">{meta}</p>}{description && <p>{description}</p>}{technologies && <p className="resume-technologies">{technologies}</p>}</div>; }
