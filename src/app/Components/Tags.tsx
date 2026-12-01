import React from "react";

export default function Tags({ items, label }: { items: string[]; label?: string }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2" aria-label={label}>
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-brand-50 px-3 py-1 text-xs text-brand-950/70 dark:border-white/10 dark:text-brand-50/65"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
