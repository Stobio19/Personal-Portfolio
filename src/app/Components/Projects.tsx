import React from "react";
import Section from "./Section";
import Tags from "./Tags";
import { ArrowUpRight } from "./icons";
import { projects } from "../data/profile";

export default function Projects() {
  return (
    <Section id="projects" index="02" title="Projects">
      <ul className="grid gap-4 sm:grid-cols-2">
        {projects.map((project) => (
          <li
            key={project.name}
            className="group relative flex flex-col rounded-xl border bg-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-600/5 dark:bg-white/[0.02] border-slate-200 p-5 hover:border-brand-300 dark:border-white/10 dark:hover:border-white/25"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-medium">
                {project.url ? (
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">
                    {project.name}
                  </a>
                ) : (
                  project.name
                )}
              </h3>
              {project.url && (
                <ArrowUpRight className="shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              )}
            </div>
            <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">{project.period}</p>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {project.description}
            </p>
            <Tags items={project.tags} label="Technologies" />
          </li>
        ))}
      </ul>
    </Section>
  );
}
