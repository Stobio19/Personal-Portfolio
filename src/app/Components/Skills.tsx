import React from "react";
import Section from "./Section";
import SkillIcon from "./SkillIcon";
import { skills } from "../data/profile";

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="space-y-8">
        {skills.map((group) => (
          <div key={group.group} className="grid gap-3 sm:grid-cols-[160px_1fr] sm:gap-6">
            <dt className="text-sm font-medium">{group.group}</dt>
            <dd className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-700 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-600"
                >
                  <SkillIcon name={item} />
                  {item}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
