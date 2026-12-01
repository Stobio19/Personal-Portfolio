import React from "react";

export default function Tags({ items, label }: { items: string[]; label?: string }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2" aria-label={label}>
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-zinc-200 px-3 py-1 text-xs text-zinc-600 dark:border-zinc-800 dark:text-zinc-400"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
