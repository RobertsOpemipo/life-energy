'use client';

import { addTransitionType, startTransition, useState, ViewTransition } from 'react';
import ProjectCard from '@/components/ProjectCard';
import { projects } from '@/lib/site';

const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];

/** Filterable case-study grid. Filtering runs in a transition so the cards glide to their new spots. */
export default function ProjectsGrid() {
  const [filter, setFilter] = useState('All');
  const shown = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <div role="group" aria-label="Filter projects" className="no-scrollbar flex gap-2 overflow-x-auto">
        {categories.map((c) => {
          const count = c === 'All' ? projects.length : projects.filter((p) => p.category === c).length;
          const active = c === filter;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() =>
                startTransition(() => {
                  addTransitionType('filter');
                  setFilter(c);
                })
              }
              className={`inline-flex h-10 shrink-0 items-center whitespace-nowrap rounded-full border px-4 text-sm font-medium transition-colors ${
                active ? 'border-ink bg-ink text-cream' : 'border-ink/15 text-ink/70 hover:border-ink/40 hover:text-ink'
              }`}
            >
              {c} <span className="ml-1 tabular-nums opacity-50">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => (
          <ViewTransition
            key={p.slug}
            enter={{ filter: 'card-in', default: 'none' }}
            exit={{ filter: 'card-out', default: 'none' }}
            update={{ filter: 'card-move', default: 'none' }}
            default="none"
          >
            <div className="h-80 sm:h-96">
              <ProjectCard project={p} priority={i < 3} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
            </div>
          </ViewTransition>
        ))}
      </div>
    </>
  );
}
