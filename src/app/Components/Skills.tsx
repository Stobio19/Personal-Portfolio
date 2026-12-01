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
                  className="group inline-flex items-center gap-2 rounded-md border border-brand-50 bg-white px-3 py-1.5 text-sm text-brand-950/80 transition-colors hover:border-brand-200 dark:border-white/10 dark:bg-brand-950 dark:text-brand-50/85 dark:hover:border-white/25"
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
