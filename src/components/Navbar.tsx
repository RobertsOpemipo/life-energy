'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PhoneCall, Menu, X, ArrowUpRight } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import ThemeToggle from '@/components/ThemeToggle';
import { navIndex, navLinks, navTransition, site } from '@/lib/site';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Each link slides the next page in from the side it sits on in the menu. Clicking the page
  // you're already on glides back to the top instead of reloading it.
  const linkProps = (href: string, close = false) => ({
    transitionTypes: navTransition(pathname, href),
    onClick: (e: React.MouseEvent) => {
      if (close) setOpen(false);
      if (href === pathname) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // On the home page the bar floats over the full-screen hero: transparent with white text at
  // the top, then it tightens into a frosted-glass pill once you start scrolling.
  const home = pathname === '/';
  const overlay = home && !scrolled && !open;
  const glass = scrolled || open;

  return (
    <header className={`${home ? 'fixed inset-x-0' : 'sticky'} top-0 z-50 px-3 pt-3 sm:px-4`}>
      <div
        className={`mx-auto border transition-[max-width,background-color,border-color,box-shadow,border-radius] duration-500 ease-out ${
          glass
            ? `glass-nav ${open ? 'max-w-7xl rounded-2xl' : 'max-w-6xl rounded-[1.4rem]'}`
            : 'max-w-7xl rounded-2xl border-transparent bg-transparent'
        }`}
      >
        <div
          className={`flex items-center justify-between gap-4 px-4 transition-[padding] duration-500 sm:px-5 ${
            glass && !open ? 'py-2' : 'py-3'
          }`}
        >
          <Link href="/" {...linkProps('/')} className="flex items-center gap-2.5 shrink-0 group" aria-label="LifeEnergy home">
            <BrandLogo size="md" className="transition-transform group-hover:rotate-[-6deg]" />
            <span className={`text-xl font-semibold tracking-tight transition-colors ${overlay ? 'text-white' : 'text-ink'}`}>
              LifeEnergy
            </span>
          </Link>

          <nav
            className={`hidden lg:flex items-center gap-1 rounded-full p-1 transition-colors ${
              overlay ? 'bg-white/10 backdrop-blur-md' : 'bg-ink/[0.04]'
            }`}
          >
            {navLinks.map((link, i) => {
              const active = navIndex(pathname) === i;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  {...linkProps(link.href)}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                    active
                      ? overlay
                        ? 'bg-white text-night shadow-sm'
                        : 'bg-surface text-ink shadow-sm'
                      : overlay
                        ? 'text-white/75 hover:text-white'
                        : 'text-ink/65 hover:text-ink'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          <div className="hidden sm:flex items-center gap-2">
            <ThemeToggle className="flex" />
            <a
              href={site.phoneHref}
              className={`hidden md:flex lg:hidden xl:flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                overlay ? 'text-white/80 hover:text-white' : 'text-ink/70 hover:text-ink'
              }`}
            >
              <PhoneCall className={`h-4 w-4 ${overlay ? 'text-sun' : 'text-leaf'}`} />
              {site.phone}
            </a>
            <Link
              href="/contact"
              {...linkProps('/contact')}
              className={`group flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                overlay ? 'bg-white text-night hover:bg-sun' : 'bg-ink text-cream hover:bg-leaf hover:text-white'
              }`}
            >
              Get a quote
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle className="flex sm:hidden" />
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className={`lg:hidden rounded-xl p-2 transition ${overlay ? 'text-white hover:bg-white/10' : 'text-ink hover:bg-ink/5'}`}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden border-t border-ink/5 px-4 pb-5 pt-3">
            <nav className="flex flex-col">
              {navLinks.map((link, i) => {
                const active = navIndex(pathname) === i;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    {...linkProps(link.href, true)}
                    className={`rounded-xl px-3 py-3 text-lg font-medium ${
                      active ? 'bg-mint text-leaf' : 'text-ink hover:bg-ink/5'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <a
                href={site.phoneHref}
                className="flex items-center justify-center gap-2 rounded-xl border border-ink/10 py-3 text-sm font-medium"
              >
                <PhoneCall className="h-4 w-4 text-leaf" /> Call us
              </a>
              <Link
                href="/contact"
                {...linkProps('/contact', true)}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-ink py-3 text-sm font-medium text-cream"
              >
                Get a quote <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
