"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Code2, GitBranch, Star } from "lucide-react";
import Image from "next/image";
import type { MouseEvent } from "react";

import { SectionHeader } from "@/components/SectionHeader";
import { profile, projects } from "@/constants/portfolio";
import type { GitHubRepository } from "@/types/portfolio";

const featuredAliases: Record<string, string[]> = {
  protech: ["protechctu"],
  loveinloop: ["webloveinloop"],
  psicogestao: ["psicogestao"],
  ajudaqui: ["ajudaqui"],
  "monstros-e-tesouros": ["monstrosetesourosfservice"],
};

function normalized(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function ProjectCard({ project, index, repository }: { project: (typeof projects)[number]; index: number; repository?: GitHubRepository }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-120, 120], [5, -5]), { stiffness: 160, damping: 18 });
  const rotateY = useSpring(useTransform(x, [-120, 120], [-5, 5]), { stiffness: 160, damping: 18 });
  const github = repository?.html_url ?? project.github;
  const demo = repository?.homepage || project.demo;

  function onMove(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left - rect.width / 2);
    y.set(event.clientY - rect.top - rect.height / 2);
  }

  return (
    <motion.article className="group grid overflow-hidden border border-line bg-card lg:grid-cols-[1fr_0.86fr]" style={{ rotateX, rotateY, transformPerspective: 900 }} onMouseMove={onMove} onMouseLeave={() => { x.set(0); y.set(0); }} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.08 }}>
      <div className="relative min-h-[230px] overflow-hidden bg-[#f8f7f3] sm:min-h-[280px] lg:min-h-[420px]">
        <Image src={project.image} alt={`Imagem de apresentação do projeto ${project.title}`} fill sizes="(max-width: 1024px) 100vw, 58vw" className={`${project.imageFit === "contain" ? "object-contain" : "object-cover"} transition duration-700 group-hover:scale-[1.03]`} />
      </div>
      <div className="flex min-h-[320px] flex-col justify-between p-5 sm:min-h-[360px] sm:p-9">
        <div>
          <div className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-brand"><span>{String(index + 1).padStart(2, "0")} / Destaque</span><span className="text-muted-foreground">Projeto em destaque</span></div>
          <h3 className="mt-5 font-heading text-5xl uppercase leading-none text-foreground sm:text-7xl">{project.title}</h3>
          <p className="mt-6 text-base leading-8 text-muted-foreground">{project.description}</p>
        </div>
        <div>
          <div className="mt-8 flex flex-wrap gap-2">{project.technologies.map((tech) => <span key={tech} className="border border-line px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{tech}</span>)}</div>
          <div className="mt-6 grid grid-cols-2 gap-3">{project.images.map((image, imageIndex) => <div key={image} className="relative aspect-[4/2.7] overflow-hidden border border-line bg-background"><Image src={image} alt={`Imagem ${imageIndex + 1} do projeto ${project.title}`} fill sizes="(max-width: 1024px) 42vw, 16vw" className="object-cover transition duration-500 group-hover:scale-105" /></div>)}</div>
          <div className="mt-8 flex flex-wrap gap-3">
            {project.privateCode ? <span className="inline-flex h-11 items-center gap-2 rounded-full border border-line px-5 text-sm font-medium text-muted-foreground"><GitBranch className="h-4 w-4" />Repositório privado</span> : github ? <a href={github} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition hover:bg-brand"><GitBranch className="h-4 w-4" />Ver código</a> : <span className="inline-flex h-11 items-center gap-2 rounded-full border border-line px-5 text-sm font-medium text-muted-foreground"><GitBranch className="h-4 w-4" />Código não publicado</span>}
            {demo && <a href={demo} target={demo.startsWith("http") ? "_blank" : undefined} rel={demo.startsWith("http") ? "noreferrer" : undefined} className="inline-flex h-11 items-center gap-2 rounded-full border border-line px-5 text-sm font-medium transition hover:bg-foreground hover:text-background"><ArrowUpRight className="h-4 w-4" />Ver projeto</a>}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function RepositoryCard({ repository, index }: { repository: GitHubRepository; index: number }) {
  const updated = new Intl.DateTimeFormat("pt-BR", { month: "short", year: "numeric" }).format(new Date(repository.updated_at));
  const tags = repository.topics.slice(0, 3);

  return (
    <motion.a href={repository.html_url} target="_blank" rel="noreferrer" className="group flex min-h-64 flex-col justify-between border border-line bg-card p-5 transition-colors hover:border-foreground sm:p-6" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: Math.min(index * 0.035, 0.25) }}>
      <div>
        <div className="flex items-start justify-between gap-4"><span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">GitHub / {String(index + 1).padStart(2, "0")}</span><ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></div>
        <h4 className="mt-6 break-words font-heading text-3xl uppercase leading-none sm:text-4xl">{repository.name}</h4>
        <p className="mt-4 line-clamp-3 text-sm leading-6 text-muted-foreground">{repository.description || "Projeto, estudo ou experimento publicado no meu GitHub."}</p>
      </div>
      <div className="mt-7">
        {(tags.length > 0 || repository.language) && <div className="mb-5 flex flex-wrap gap-2">{[repository.language, ...tags].filter(Boolean).slice(0, 4).map((tag) => <span key={tag} className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">#{tag}</span>)}</div>}
        <div className="flex items-center justify-between border-t border-line pt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground"><span>Atualizado {updated}</span>{repository.stargazers_count > 0 && <span className="flex items-center gap-1"><Star className="h-3 w-3" />{repository.stargazers_count}</span>}</div>
      </div>
    </motion.a>
  );
}

export function Projects({ repositories }: { repositories: GitHubRepository[] }) {
  const featuredRepos = projects.map((project) => repositories.find((repo) => (featuredAliases[project.slug] ?? [project.slug]).some((alias) => normalized(repo.name) === normalized(alias))));
  const featuredIds = new Set(featuredRepos.filter(Boolean).map((repo) => repo!.id));
  const catalog = repositories.filter((repo) => !featuredIds.has(repo.id));

  return (
    <section id="projetos" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
      <SectionHeader eyebrow="Projetos" title="Soluções construídas na prática." description="Aplicações com interfaces, regras de negócio, persistência, integrações e testes. Os projetos com repositório público oferecem acesso direto ao código-fonte." />
      <div className="grid gap-8">{projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} repository={featuredRepos[index]} />)}</div>

      <div className="mt-20 border-t border-line pt-10 sm:mt-28 sm:pt-14">
        <div className="mb-8 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div><p className="font-mono text-xs uppercase tracking-[0.24em] text-brand">Arquivo GitHub</p><h3 className="mt-3 max-w-3xl font-heading text-4xl uppercase leading-none sm:text-6xl">Outros projetos, estudos e experimentos.</h3><p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">Uma visão mais ampla do que construo na prática. O catálogo é atualizado a partir dos meus repositórios públicos.</p></div>
          <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex h-11 w-fit items-center gap-2 rounded-full border border-line px-5 text-sm font-medium transition hover:bg-foreground hover:text-background"><GitBranch className="h-4 w-4" />Ver perfil completo</a>
        </div>
        {catalog.length > 0 ? <div className="grid sm:grid-cols-2 lg:grid-cols-3">{catalog.map((repository, index) => <RepositoryCard key={repository.id} repository={repository} index={index} />)}</div> : <div className="flex items-center gap-3 border border-line bg-card p-6 text-sm text-muted-foreground"><Code2 className="h-5 w-5 text-brand" />Os projetos em destaque continuam disponíveis enquanto o catálogo do GitHub é atualizado.</div>}
      </div>
    </section>
  );
}
