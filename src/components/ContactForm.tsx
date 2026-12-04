'use client';

import { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

const field =
  'w-full rounded-2xl border border-ink/10 bg-cream/60 px-5 py-4 text-base outline-none transition placeholder:text-ink/35 focus:border-leaf focus:bg-surface';

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-ink/[0.07] bg-surface p-12 text-center">
        <CheckCircle2 className="h-12 w-12 text-leaf" />
        <h2 className="mt-5 text-2xl font-semibold">Thanks — message received.</h2>
        <p className="mt-2 text-ink/60">We&apos;ll be in touch within one business day.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="grid gap-5 rounded-3xl border border-ink/[0.07] bg-surface p-6 sm:grid-cols-2 sm:p-10"
    >
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium">Your name</label>
        <input id="name" name="name" required placeholder="John Doe" className={field} />
      </div>
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium">Email address</label>
        <input id="email" name="email" type="email" required placeholder="john@example.com" className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="type" className="mb-2 block text-sm font-medium">Property type</label>
        <select id="type" name="type" className={field} defaultValue="Home">
          <option>Home</option>
          <option>Business</option>
          <option>Farm / industrial</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="mb-2 block text-sm font-medium">Message</label>
        <textarea id="message" name="message" rows={5} required placeholder="Describe your solar power requirements..." className={field} />
      </div>
      <button
        type="submit"
        className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-8 py-4 font-medium text-cream transition hover:bg-leaf hover:text-white sm:col-span-2 sm:justify-self-start"
      >
        Send message
        <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </button>
    </form>
  );
}
