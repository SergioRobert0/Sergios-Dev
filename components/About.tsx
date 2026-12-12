"use client";

import { motion } from "framer-motion";

import { Reveal } from "@/components/Motion";
import { SectionHeader } from "@/components/SectionHeader";
import { stats } from "@/constants/portfolio";

export function About() {
  return (
    <section id="sobre" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
      <SectionHeader
        eyebrow="Sobre mim"
        title="Desenvolvimento de ponta a ponta."
        description="Da interface ao banco de dados, construo e evoluo aplicações com foco em funcionalidades, organização do código e testes."
      />

      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <div className="border-y border-line py-8">
            <p className="text-2xl leading-10 text-foreground">
              Sou desenvolvedor de software em início de carreira, estudante de
              Ciência da Computação e técnico em Desenvolvimento de Sistemas.
              Desenvolvo soluções com React, Next.js, TypeScript, Flutter e Dart.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="grid gap-5 text-lg leading-9 text-muted-foreground">
            <p>
              Nos meus projetos, trabalhei com APIs, pagamentos, autenticação,
              bancos de dados relacionais, aplicativos offline e testes.
              Gosto de transformar necessidades em funcionalidades utilizáveis.
            </p>
            <p>
              Minha experiência com suporte de TI fortaleceu minha capacidade
              de investigar problemas, documentar soluções e comunicar decisões
              técnicas com clareza.
            </p>
          </div>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            className="bg-card p-6"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.06 }}
          >
            <div className="font-heading text-6xl text-brand">
              {stat.value.toLocaleString("pt-BR")}{stat.suffix ?? ""}
            </div>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
