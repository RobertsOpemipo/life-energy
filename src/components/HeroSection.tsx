import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TextShimmer } from "@/components/arc/text-shimmer/text-shimmer";
import HeroScene from "@/components/HeroScene";
import StatCounter from "@/components/StatCounter";
import { stats } from "@/lib/site";

const title: { text: string; accent?: boolean }[] = [
  { text: "Installation" },
  { text: "and" },
  { text: "maintenance" },
  { text: "of" },
  // One unit, so "solar panels" always lands on a line together (no orphaned "panels").
  { text: "solar panels", accent: true },
];

/** Delay (ms) for an element's entrance; the CSS in globals.css (.hero-in) reads it. */
const d = (ms: number) => ({ "--d": ms }) as CSSProperties;

export default function HeroSection() {
  return (
    // Full-screen and full-bleed: it sits under the (fixed) navbar on the home page.
    <section className="relative z-[1]">
      <div className="hero-sky relative isolate min-h-svh overflow-clip rounded-b-[2.5rem] text-white lg:min-h-[max(760px,100svh)]">
        {/* 3D sunrise; the CSS gradient on .hero-sky shows until it loads (or if WebGL is unavailable). */}
        <HeroScene className="absolute inset-0 -z-10" />
        {/* Scrims keep text legible without hiding the scene: darker on the left (headline) and at the bottom (stats). */}
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(11_23_18/0.75)_0%,rgb(11_23_18/0.35)_55%,transparent_70%)] lg:bg-[linear-gradient(100deg,rgb(11_23_18/0.7)_0%,rgb(11_23_18/0.2)_50%,transparent_75%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[38%] bg-gradient-to-t from-night via-night/70 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-night/60 to-transparent" />

        {/*
         * Editorial layout on a 12-column grid:
         *   top     the status pill and a small meta line, on one row
         *   middle  the headline (8 columns) with an aside (4 columns) for the pitch and the actions
         *   bottom  key figures on a hairline, pinned to the bottom of the screen
         * Spacing steps (8px grid): 8 inside groups, 24-32 between related items, 48+ between groups.
         */}
        {/* Same container as the navbar (outer px-3/4, max-w-7xl, inner px-4/5), so the text lines up with the logo. */}
        <div className="hero-content flex min-h-svh flex-col px-3 pb-6 pt-28 sm:px-4 sm:pb-10 sm:pt-36 lg:min-h-[max(760px,100svh)] lg:pt-36">
          <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 sm:px-5">
            <div
              className="hero-in flex items-center justify-between gap-6"
              style={d(100)}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-night/40 px-4 py-2 text-sm font-medium backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sun opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-sun" />
                </span>
                <span className="arc contents [--text-shimmer-base:rgb(255_255_255/0.6)] [--text-shimmer-highlight:#fff]">
                  <TextShimmer duration={2.4}>
                    Generating clean energy
                  </TextShimmer>
                </span>
              </div>
              <p className="hidden text-xs font-medium uppercase tracking-[0.2em] text-white/55 md:block">
                Since 2014 <span className="mx-2 text-white/25">/</span> Homes
                &amp; businesses
              </p>
            </div>

            <div className="mt-8 grid gap-y-8 sm:mt-10 lg:mt-12 lg:grid-cols-12 lg:gap-x-8">
              <h1 data-hero-title className="text-[clamp(2.4rem,11vw,3.25rem)] font-semibold leading-[0.98] tracking-[-0.04em] sm:text-7xl lg:col-span-8 lg:text-[clamp(4.25rem,6.3vw,6.5rem)] lg:leading-[0.94]">
                {title.map((w, i) => (
                  <span key={w.text}>
                    <span className="hero-word">
                      <span
                        style={{ "--i": i } as CSSProperties}
                        className={
                          w.accent
                            ? "whitespace-nowrap pr-[0.08em] font-serif font-normal italic text-sun"
                            : undefined
                        }
                      >
                        {w.text}
                      </span>
                    </span>{" "}
                  </span>
                ))}
              </h1>

              <div
                data-hero-aside
                className="hero-in lg:col-span-4 lg:col-start-9 lg:mt-3 lg:border-t lg:border-white/15 lg:pt-6 xl:col-span-3 xl:col-start-10"
                style={d(850)}
              >
                <p className="max-w-md text-base leading-relaxed text-white/75 sm:text-lg lg:text-base">
                  We design, install and look after solar systems that cut your
                  energy bills and your carbon footprint — from the first survey
                  to decades of output.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-8 lg:flex-col">
                  <Link
                    href="/contact"
                    transitionTypes={["nav-forward"]}
                    className="group btn btn-md bg-sun text-night shadow-[0_10px_40px_-12px_rgb(255_178_30/0.7)] hover:bg-white sm:btn-lg lg:btn-md lg:w-full lg:justify-between lg:px-6"
                  >
                    Get a free quote
                    <ArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href="/projects"
                    transitionTypes={["nav-forward"]}
                    className="group btn btn-md border border-white/25 bg-night/30 backdrop-blur-md hover:border-white/60 hover:bg-white/10 sm:btn-lg lg:btn-md lg:w-full lg:justify-between lg:px-6"
                  >
                    See our projects
                    <ArrowUpRight className="text-white/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Phones and portrait tablets: a clear band where the 3D scene puts its horizon (HeroScene reads [data-hero-horizon]). */}
            <div
              data-hero-horizon
              aria-hidden
              className="h-[clamp(10rem,28svh,15rem)] shrink-0 lg:hidden"
            />

            <dl
              className="hero-in mt-auto grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/15 pt-6 sm:pt-8 md:grid-cols-4 md:gap-x-10"
              style={d(1200)}
            >
              {stats.map((s) => (
                // dt comes first in the markup (as <dl> requires); flex-col-reverse shows the figure first.
                <div key={s.label} className="flex min-w-0 flex-col-reverse">
                  <dt className="mt-2 text-sm text-white/60">{s.label}</dt>
                  <dd className="text-3xl font-semibold leading-none tracking-tight md:text-4xl xl:text-5xl">
                    <StatCounter stat={s} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
