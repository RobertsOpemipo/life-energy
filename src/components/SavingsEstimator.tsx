'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { site } from '@/lib/site';

const fmt = (n: number) => `${site.currency}${Math.round(n).toLocaleString('en-US')}`;

export default function SavingsEstimator() {
  const [bill, setBill] = useState(250);
  const [coverage, setCoverage] = useState(70);

  const annual = bill * 12 * (coverage / 100);
  const lifetime = annual * 25;
  const billFill = ((bill - 50) / (1000 - 50)) * 100;
  const coverageFill = ((coverage - 30) / (100 - 30)) * 100;

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-lg font-semibold">Estimate your savings</h3>
        <span className="text-xs text-white/45">Rough estimate</span>
      </div>

      <div className="mt-8 space-y-8">
        <div>
          <div className="flex items-center justify-between text-sm">
            <label htmlFor="bill" className="text-white/65">Monthly electricity bill</label>
            <span className="font-semibold tabular-nums">{fmt(bill)}</span>
          </div>
          <input
            id="bill"
            type="range"
            min={50}
            max={1000}
            step={10}
            value={bill}
            onChange={(e) => setBill(Number(e.target.value))}
            className="range mt-4"
            style={{ ['--fill' as string]: `${billFill}%` }}
          />
        </div>
        <div>
          <div className="flex items-center justify-between text-sm">
            <label htmlFor="coverage" className="text-white/65">Usage covered by solar</label>
            <span className="font-semibold tabular-nums">{coverage}%</span>
          </div>
          <input
            id="coverage"
            type="range"
            min={30}
            max={100}
            step={5}
            value={coverage}
            onChange={(e) => setCoverage(Number(e.target.value))}
            className="range mt-4"
            style={{ ['--fill' as string]: `${coverageFill}%` }}
          />
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-sun p-4 text-ink">
          <p className="text-xs font-medium text-ink/60">Per year</p>
          <p className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight tabular-nums">{fmt(annual)}</p>
        </div>
        <div className="rounded-2xl bg-white/[0.06] p-4">
          <p className="text-xs font-medium text-white/50">Over 25 years</p>
          <p className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight tabular-nums">{fmt(lifetime)}</p>
        </div>
      </div>

      <Link
        href="/contact"
        className="group mt-6 flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-sun"
      >
        Get an exact quote
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </div>
  );
}
