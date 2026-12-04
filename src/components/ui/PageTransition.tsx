import { ViewTransition } from 'react';

/**
 * Wraps a page's content so route changes slide in the direction of travel.
 * Links tag navigations with `nav-forward` / `nav-back` (see `navTransition` in lib/site).
 * Untagged navigations (browser back/forward, refreshes) don't animate.
 * Must sit in each page.tsx, not the layout: layouts persist, so they never enter or exit.
 */
export default function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition
      enter={{ 'nav-forward': 'nav-forward', 'nav-back': 'nav-back', default: 'none' }}
      exit={{ 'nav-forward': 'nav-forward', 'nav-back': 'nav-back', default: 'none' }}
      default="none"
    >
      <div>{children}</div>
    </ViewTransition>
  );
}
