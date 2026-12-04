'use client';

import { useSyncExternalStore } from 'react';
import { ThemeSwitch, type Theme } from '@/components/arc/theme-switch/theme-switch';

/** Inline script run before paint so the page never flashes the wrong theme. */
export const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

/** Reads the theme from the <html> class, so every toggle on the page stays in sync. */
function useTheme(): Theme {
  return useSyncExternalStore(
    (onChange) => {
      const mo = new MutationObserver(onChange);
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
      return () => mo.disconnect();
    },
    () => (document.documentElement.classList.contains('dark') ? 'dark' : 'light'),
    () => 'light'
  );
}

function applyTheme(next: Theme) {
  document.documentElement.classList.toggle('dark', next === 'dark');
  try {
    localStorage.setItem('theme', next);
  } catch {}
}

/**
 * Eclipse: the next appearance crosses the page as a disc that slides in from the
 * toggle's side, like the moon passing in front of the sun.
 */
function runEclipse(next: Theme, trigger: HTMLElement) {
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!document.startViewTransition || reduce) {
    // Fallback: a short colour cross-fade instead of the sweep.
    root.classList.add('theme-transition');
    applyTheme(next);
    window.setTimeout(() => root.classList.remove('theme-transition'), 400);
    return;
  }

  const rect = trigger.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  // A disc big enough to cover the viewport from the button's centre.
  const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

  root.dataset.themeTransition = 'eclipse';
  const transition = document.startViewTransition(() => applyTheme(next));
  transition.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(${r}px at ${x + 2 * r}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 800, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' }
      );
    })
    .catch(() => {});
  transition.finished.finally(() => delete root.dataset.themeTransition);
}

export default function ThemeToggle({ className = '' }: { className?: string }) {
  const theme = useTheme();
  return (
    <span className={`arc ${className}`}>
      <ThemeSwitch theme={theme} variant="eclipse" iconOnly onThemeChange={(next, _variant, trigger) => runEclipse(next, trigger)} />
    </span>
  );
}
