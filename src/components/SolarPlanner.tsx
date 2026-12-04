'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Move3d, Receipt, Sun, SunDim } from 'lucide-react';
import { ElasticSlider } from '@/components/arc/elastic-slider/elastic-slider';
import { SlotText } from '@/components/arc/slot-text/slot-text';
import SolarScene from '@/components/SolarScene';
import { site } from '@/lib/site';

const fmt = (n: number) => `${site.currency}${Math.round(n).toLocaleString('en-US')}`;
const MAX_PANELS = 12;
const KW_PER_PANEL = 0.4;

export default function SolarPlanner() {
  const [bill, setBill] = useState(250);
  const [coverage, setCoverage] = useState(70);

  const annual = bill * 12 * (coverage / 100);
  const lifetime = annual * 25;
  const panels = Math.max(2, Math.round((coverage / 100) * MAX_PANELS));

  return (
    <div className="grid overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] lg:grid-cols-12">
      {/* 3D preview */}
      <div className="relative min-h-[320px] bg-[radial-gradient(120%_90%_at_50%_0%,rgb(255_178_30/0.18),transparent_60%)] sm:min-h-[420px] lg:col-span-7">
        <SolarScene panels={panels} className="absolute inset-0" />
        <div className="pointer-events-none absolute left-5 top-5 flex flex-wrap gap-2">
          <span className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium backdrop-blur-md">
            <span className="arc arc-inherit contents">
              <SlotText value={panels} spins={0} duration={0.4} />
            </span>{' '}
            panels · {(panels * KW_PER_PANEL).toFixed(1)} kW system
          </span>
        </div>
        <span className="pointer-events-none absolute bottom-5 left-5 flex items-center gap-2 text-xs text-white/50">
          <Move3d className="h-4 w-4" /> Drag to rotate
        </span>
      </div>

      {/* Controls */}
      <div className="@container border-t border-white/10 p-5 sm:p-8 lg:col-span-5 lg:border-l lg:border-t-0">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-lg font-semibold">Estimate your savings</h3>
          <span className="text-xs text-white/45">Rough estimate</span>
        </div>

        <div className="arc arc-on-forest mt-8 space-y-7" data-theme="dark">
          <ElasticSlider
            label="Monthly electricity bill"
            value={bill}
            onValueChange={setBill}
            min={50}
            max={1000}
            step={10}
            marks={[{ value: 50, label: fmt(50) }, { value: 500, label: fmt(500) }, { value: 1000, label: fmt(1000) }]}
            format={fmt}
            startIcon={<Receipt size={16} />}
            endIcon={<Receipt size={18} />}
          />
          <ElasticSlider
            label="Usage covered by solar"
            value={coverage}
            onValueChange={setCoverage}
            min={30}
            max={100}
            step={5}
            marks={[{ value: 30, label: '30%' }, { value: 50, label: '50%' }, { value: 75, label: '75%' }, { value: 100, label: '100%' }]}
            format={(v) => `${v}%`}
            startIcon={<SunDim size={16} />}
            endIcon={<Sun size={18} />}
          />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 @[20rem]:grid-cols-2">
          <div className="rounded-2xl bg-sun p-4 text-night">
            <p className="text-xs font-medium text-night/60">Per year</p>
            <p className="mt-1 text-[1.75rem] font-semibold leading-tight tracking-tight @[20rem]:text-2xl @md:text-3xl">
              <span className="arc arc-inherit contents">
                <SlotText value={Math.round(annual)} format={fmt} spins={0} duration={0.6} />
              </span>
            </p>
          </div>
          <div className="rounded-2xl bg-white/[0.06] p-4">
            <p className="text-xs font-medium text-white/50">Over 25 years</p>
            <p className="mt-1 text-[1.75rem] font-semibold leading-tight tracking-tight @[20rem]:text-2xl @md:text-3xl">
              <span className="arc arc-inherit contents">
                <SlotText value={Math.round(lifetime)} format={fmt} spins={0} duration={0.7} />
              </span>
            </p>
          </div>
        </div>

        <Link
          href="/contact"
          className="group mt-6 flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-night transition hover:bg-sun"
        >
          Get an exact quote
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
}
