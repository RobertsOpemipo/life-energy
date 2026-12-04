import Link from 'next/link';
import { PhoneCall, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import NewsletterForm from '@/components/NewsletterForm';
import { Accent } from '@/components/ui/SectionHeading';
import { navLinks, services, site } from '@/lib/site';

const socials = [
  { label: 'Instagram', short: 'IG' },
  { label: 'X', short: 'X' },
  { label: 'LinkedIn', short: 'in' },
  { label: 'Facebook', short: 'fb' },
];

export default function FooterSection() {
  return (
    <footer className="px-3 sm:px-4 pb-3 pt-24">
      {/* CTA */}
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-sun px-6 py-14 sm:px-14 sm:py-20">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/40 blur-3xl" />
        <div className="relative flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-2xl text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.02] text-night text-balance">
            Let&apos;s talk about your <Accent>next solar</Accent> project.
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-night px-7 py-4 text-base font-medium text-white transition hover:bg-forest"
            >
              Get started now
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <a
              href={site.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-night/20 px-6 py-4 text-base font-medium text-night transition hover:bg-night/5"
            >
              <PhoneCall className="h-4 w-4" /> {site.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Footer body */}
      <div className="mx-auto mt-3 max-w-7xl rounded-[2rem] bg-night px-6 pt-16 dark:border dark:border-white/10 pb-8 sm:px-14 text-white">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-2.5">
              <BrandLogo size="lg" />
              <span className="text-2xl font-semibold tracking-tight">LifeEnergy</span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-white/55">
              Clean, affordable solar for homes and businesses — designed, installed and looked after by one team.
            </p>
            <NewsletterForm />
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-medium text-white/40">Services</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.title}>
                  <Link href="/service" className="text-white/80 transition hover:text-sun">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-medium text-white/40">Company</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/80 transition hover:text-sun">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-medium text-white/40">Contact</h3>
            <ul className="mt-5 space-y-4 text-sm text-white/80">
              <li>
                <a href={site.phoneHref} className="flex items-center gap-3 transition hover:text-sun">
                  <PhoneCall className="h-4 w-4 text-sun" /> {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 transition hover:text-sun">
                  <Mail className="h-4 w-4 text-sun" /> {site.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sun" /> {site.address}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse items-center justify-between gap-5 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-white/45">© {new Date().getFullYear()} LifeEnergy. All rights reserved.</p>
          <div className="flex gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href="#"
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-xs font-semibold text-white/70 transition hover:border-sun hover:bg-sun hover:text-night"
              >
                {s.short}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
