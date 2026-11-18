"use client";

import dynamic from "next/dynamic";

import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Skills } from "@/components/Skills";
import { Timeline } from "@/components/Timeline";
import type { GitHubRepository } from "@/types/portfolio";

const ResumeGenerator = dynamic(
  () => import("@/components/ResumeGenerator").then((mod) => mod.ResumeGenerator),
  { ssr: false },
);

export function PortfolioShell({ repositories }: { repositories: GitHubRepository[] }) {
  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects repositories={repositories} />
        <Timeline />
        <Skills />
        <section id="curriculo" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <ResumeGenerator />
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
