import type { ReactNode } from 'react';

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
};

export function Eyebrow({ children, tone = 'light' }: { children: ReactNode; tone?: 'light' | 'dark' }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] ${
        tone === 'dark' ? 'text-sun' : 'text-leaf'
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${tone === 'dark' ? 'bg-sun' : 'bg-leaf'}`} />
      {children}
    </span>
  );
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
}: SectionHeadingProps) {
  const centered = align === 'center';
  return (
    <div className={`max-w-2xl ${centered ? 'mx-auto text-center' : ''}`}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2
        className={`mt-4 text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.05] text-balance ${
          tone === 'dark' ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-base sm:text-lg leading-relaxed text-pretty ${
            tone === 'dark' ? 'text-white/65' : 'text-ink/60'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

/** Serif-italic accent used inside headings. */
export function Accent({ children }: { children: ReactNode }) {
  return <em className="font-display font-normal italic tracking-normal">{children}</em>;
}
