import React from "react";

export default function Tags({ items, label }: { items: string[]; label?: string }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2" aria-label={label}>
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 dark:bg-brand-500/10 dark:text-brand-300"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
