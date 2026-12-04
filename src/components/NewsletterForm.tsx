'use client';

import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

export default function NewsletterForm() {
  const [done, setDone] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
      className="relative max-w-sm"
    >
      <label htmlFor="newsletter" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter"
        type="email"
        required
        placeholder="Your email for solar tips"
        className="w-full rounded-full border border-white/15 bg-white/5 py-3.5 pl-5 pr-14 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-sun"
      />
      <button
        type="submit"
        aria-label="Subscribe"
        className="absolute right-1.5 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-sun text-night transition hover:bg-white"
      >
        {done ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
      </button>
      {done && <p className="mt-2 pl-5 text-xs text-sun">Thanks — you&apos;re on the list.</p>}
    </form>
  );
}
