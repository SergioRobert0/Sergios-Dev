import { Reveal } from "@/components/Motion";
import { SectionHeader } from "@/components/SectionHeader";
import { skillCategories } from "@/constants/portfolio";

export function Skills() {
  return (
    <section id="habilidades" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
      <SectionHeader
        eyebrow="Habilidades"
        title="Tecnologias aplicadas em projetos."
        description="Competências demonstradas em aplicações web, mobile e desktop publicadas no GitHub."
      />
      <div className="grid gap-px overflow-hidden border border-line bg-line lg:grid-cols-2">
        {skillCategories.map((category, index) => (
          <Reveal key={category.title} delay={index * 0.05}>
            <article className="h-full bg-card p-6 sm:p-8">
              <h3 className="font-heading text-5xl uppercase leading-none">
                {category.title}
              </h3>
              <div className="mt-8 grid gap-6">
                {category.skills.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <div key={skill.name}>
                      <div className="mb-3 flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="grid h-10 w-10 place-items-center rounded-full bg-background text-brand">
                            <Icon className="h-5 w-5" />
                          </span>
                          <span className="text-sm font-medium leading-5 sm:text-base">{skill.name}</span>
                        </div>
                      </div>
                      {skill.evidence && (
                        <p className="pl-[52px] font-mono text-[11px] leading-5 tracking-[0.03em] text-muted-foreground">
                          Aplicado em {skill.evidence}
                          {skill.evidenceUrl && <a href={skill.evidenceUrl} target="_blank" rel="noreferrer" className="ml-2 underline decoration-line underline-offset-4 transition hover:text-brand" aria-label={`Ver código que demonstra ${skill.name}`}>Ver código</a>}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
