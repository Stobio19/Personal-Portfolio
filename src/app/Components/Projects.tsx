import React from "react";
import Section from "./Section";
import Tags from "./Tags";
import { ArrowUpRight } from "./icons/Social";
import { projects } from "../data/profile";

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <ul className="grid gap-4 sm:grid-cols-2">
        {projects.map((project) => (
          <li
            key={project.name}
            className="group relative flex flex-col rounded-lg border border-zinc-200 p-5 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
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
                <ArrowUpRight className="shrink-0 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              )}
            </div>
            <p className="mt-1 font-mono text-xs text-zinc-500 dark:text-zinc-400">{project.period}</p>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {project.description}
            </p>
            <Tags items={project.tags} label="Technologies" />
          </li>
        ))}
      </ul>
    </Section>
  );
}
