import { ViewTransition } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/lib/site';

/**
 * A project tile. Its photo shares a view-transition name with the hero image on the
 * case-study page, so clicking it morphs the photo into place instead of cutting.
 */
export default function ProjectCard({
  project: p,
  sizes,
  className = '',
  priority,
}: {
  project: Project;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Link
      href={`/projects/${p.slug}`}
      className={`group relative block h-full overflow-hidden rounded-3xl bg-sand outline-offset-4 ${className}`}
    >
      <ViewTransition name={`project-${p.slug}`} share="morph" default="none">
        <div className="absolute inset-0 overflow-hidden rounded-3xl">
          <Image
            src={p.img}
            placeholder="blur"
            alt={p.alt}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
      </ViewTransition>
      <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/10 to-transparent opacity-90 transition-opacity md:opacity-60 md:group-hover:opacity-100" />
      <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 text-white">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-sun">
            {p.category} · {p.place}
          </p>
          <p className="mt-1 text-lg font-semibold leading-snug">{p.title}</p>
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur transition-all group-hover:bg-sun group-hover:text-night">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>
    </Link>
  );
}
