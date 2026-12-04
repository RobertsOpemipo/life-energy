"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import BrandLogo from "@/components/BrandLogo";
import {
  Link2,
  Camera,
  Briefcase,
  MessageCircle,
  PhoneCall,
  Mail,
  MapPin,
  Check,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { navLinks, navTransition, services, site } from "@/lib/site";

const socials = [
  { label: "Instagram", icon: Camera, href: "#" },
  { label: "X (Twitter)", icon: MessageCircle, href: "#" },
  { label: "LinkedIn", icon: Briefcase, href: "#" },
  { label: "Facebook", icon: Link2, href: "#" },
];

/**
 * One wave period is 900 units wide and the path repeats it twice, so sliding the
 * 200%-wide SVG by -50% loops seamlessly with no visible jump.
 */
function Wave({
  className,
  amplitude,
  base,
  phase = 0,
}: {
  className: string;
  amplitude: number;
  base: number;
  phase?: number;
}) {
  const a = amplitude;
  const y = base;
  const seg = (x: number) =>
    `C${x + 150} ${y - a} ${x + 300} ${y - a} ${x + 450} ${y} C${x + 600} ${y + a} ${x + 750} ${y + a} ${x + 900} ${y}`;
  const d = `M${-phase} ${y} ${seg(-phase)} ${seg(900 - phase)} ${seg(1800 - phase)} V500 H${-phase} Z`;
  return <path d={d} fill="currentColor" className={className} />;
}

export default function AnimatedWaveFooter() {
  const pathname = usePathname();
  const [subscribed, setSubscribed] = React.useState(false);

  return (
    <footer className="relative isolate overflow-hidden rounded-[2rem] bg-linear-to-b from-forest to-night pt-20 text-white dark:border dark:border-white/10">
      {/* Sun glow */}
      <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-sun/20 blur-3xl" />

      {/* Animated waves */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[320px] overflow-hidden" aria-hidden>
        <div className="absolute bottom-0 h-full w-[200%] animate-wave-slow">
          <svg className="h-full w-full" viewBox="0 0 1800 500" preserveAspectRatio="none">
            <Wave className="text-leaf/15" amplitude={70} base={230} phase={0} />
          </svg>
        </div>
        <div className="absolute bottom-0 h-full w-[200%] animate-wave">
          <svg className="h-full w-full" viewBox="0 0 1800 500" preserveAspectRatio="none">
            <Wave className="text-sun/[0.07]" amplitude={55} base={300} phase={225} />
          </svg>
        </div>
        <div className="absolute bottom-0 h-full w-[200%] animate-wave [animation-direction:reverse]">
          <svg className="h-full w-full" viewBox="0 0 1800 500" preserveAspectRatio="none">
            <Wave className="text-leaf/10" amplitude={45} base={360} phase={450} />
          </svg>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-12">
          {/* Brand + newsletter */}
          <div className="col-span-2 lg:col-span-4">
            <Link href="/" className="flex items-center gap-2.5">
              <BrandLogo size="lg" />
              <span className="text-2xl font-semibold tracking-tight">LifeEnergy</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
              Clean, affordable solar for homes and businesses — designed, installed and looked after by one team.
            </p>

            <h2 className="mt-8 text-lg font-semibold">Stay connected</h2>
            {subscribed ? (
              <p className="mt-3 flex items-center gap-2 text-sm text-sun">
                <Check className="h-4 w-4" /> Thanks — you&apos;re on the list for solar tips.
              </p>
            ) : (
              <form
                className="mt-3 space-y-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubscribed(true);
                }}
              >
                <div className="space-y-2">
                  <Label htmlFor="footer-email" className="text-white/70">
                    Email
                  </Label>
                  <Input
                    id="footer-email"
                    placeholder="Enter your email"
                    type="email"
                    required
                    className="h-12 rounded-full border-white/15 bg-white/5 px-5 text-white ring-offset-night backdrop-blur-xs placeholder:text-white/40 focus-visible:ring-sun"
                  />
                </div>
                <Button
                  type="submit"
                  className="group h-12 w-full rounded-full bg-sun font-semibold text-night ring-offset-night hover:bg-white focus-visible:ring-sun"
                >
                  Subscribe
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
              </form>
            )}
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="mb-5 text-sm font-medium text-white/40">Quick links</h3>
            <nav className="space-y-3 text-sm">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  transitionTypes={navTransition(pathname, l.href)}
                  onClick={(e) => {
                    if (l.href === pathname) {
                      e.preventDefault();
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                  }}
                  className="block text-white/80 transition-colors hover:text-sun">
                  {l.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h3 className="mb-5 text-sm font-medium text-white/40">Services</h3>
            <nav className="space-y-3 text-sm">
              {services.map((s) => (
                <Link key={s.title} href="/service" className="block text-white/80 transition-colors hover:text-sun">
                  {s.title}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact + socials */}
          <div className="col-span-2 lg:col-span-3">
            <h3 className="mb-5 text-sm font-medium text-white/40">Contact us</h3>
            <address className="space-y-3 text-sm not-italic text-white/80">
              <a href={site.phoneHref} className="flex items-center gap-3 transition-colors hover:text-sun">
                <PhoneCall className="h-4 w-4 shrink-0 text-sun" /> {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 transition-colors hover:text-sun">
                <Mail className="h-4 w-4 shrink-0 text-sun" /> {site.email}
              </a>
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sun" /> {site.address}
              </p>
            </address>

            <h3 className="mb-4 mt-8 text-sm font-medium text-white/40">Follow us</h3>
            <div className="flex gap-2">
              {socials.map(({ label, icon: Icon, href }) => (
                <Button
                  key={label}
                  asChild
                  variant="ghost"
                  size="icon"
                  className="rounded-full border border-white/15 text-white/75 ring-offset-night hover:border-sun hover:bg-sun hover:text-night focus-visible:ring-sun"
                >
                  <a href={href} aria-label={label}>
                    <Icon className="h-4 w-4" />
                  </a>
                </Button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-white/10 py-8 text-sm text-white/45 sm:flex-row">
          <p>
            © {new Date().getFullYear()} LifeEnergy · A concept site, all company details are fictional.
            {site.builtBy.name && (
              <>
                {' '}Built by{' '}
                {site.builtBy.url ? (
                  <a href={site.builtBy.url} className="text-white/75 hover:text-sun">{site.builtBy.name}</a>
                ) : (
                  site.builtBy.name
                )}
                .
              </>
            )}
          </p>
          <Link href="/colophon" className="group inline-flex items-center gap-1.5 text-white/75 transition-colors hover:text-sun">
            How it&apos;s built
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
