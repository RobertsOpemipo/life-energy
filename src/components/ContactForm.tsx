'use client';

import { useActionState } from 'react';
import { ArrowUpRight, CheckCircle2, LoaderCircle } from 'lucide-react';
import { sendContactMessage, type ContactField, type ContactState } from '@/app/contact/actions';

const field =
  'w-full rounded-2xl border border-ink/10 bg-cream/60 px-5 py-4 text-base outline-none transition placeholder:text-ink/35 focus:border-leaf focus:bg-surface aria-[invalid=true]:border-ember';

const initialState: ContactState = {
  status: 'idle',
  errors: {},
  values: { name: '', email: '', type: 'Home', message: '' },
};

function FieldError({ k, errors }: { k: ContactField; errors: ContactState['errors'] }) {
  if (!errors[k]) return null;
  return (
    <p id={`${k}-error`} className="mt-2 text-sm text-ember">
      {errors[k]}
    </p>
  );
}

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContactMessage, initialState);
  const { errors, values } = state;

  if (state.status === 'success') {
    return (
      <div
        role="status"
        className="flex h-full flex-col items-center justify-center rounded-3xl border border-ink/[0.07] bg-surface p-12 text-center"
      >
        <CheckCircle2 className="h-12 w-12 text-leaf" />
        <h2 className="mt-5 text-2xl font-semibold">Thanks, {values.name.split(' ')[0]} — message received.</h2>
        <p className="mt-2 text-ink/60">We&apos;ll be in touch at {values.email} within one business day.</p>
        <p className="mt-6 max-w-sm text-xs text-ink/40">
          LifeEnergy is a concept site, so your message was checked on the server but not sent anywhere.
        </p>
      </div>
    );
  }

  const describe = (k: ContactField) => (errors[k] ? `${k}-error` : undefined);

  return (
    <form
      action={formAction}
      noValidate
      className="grid gap-5 rounded-3xl border border-ink/[0.07] bg-surface p-6 sm:grid-cols-2 sm:p-10"
    >
      {/* Honeypot for spam bots: hidden from people and screen readers. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium">Your name</label>
        <input id="name" name="name" autoComplete="name" defaultValue={values.name} placeholder="John Doe"
          aria-invalid={!!errors.name} aria-describedby={describe('name')} className={field} />
        <FieldError k="name" errors={errors} />
      </div>
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium">Email address</label>
        <input id="email" name="email" type="email" autoComplete="email" defaultValue={values.email} placeholder="john@example.com"
          aria-invalid={!!errors.email} aria-describedby={describe('email')} className={field} />
        <FieldError k="email" errors={errors} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="type" className="mb-2 block text-sm font-medium">Property type</label>
        <select id="type" name="type" defaultValue={values.type} aria-invalid={!!errors.type} aria-describedby={describe('type')} className={field}>
          <option>Home</option>
          <option>Business</option>
          <option>Farm / industrial</option>
        </select>
        <FieldError k="type" errors={errors} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="mb-2 block text-sm font-medium">Message</label>
        <textarea id="message" name="message" rows={5} defaultValue={values.message} placeholder="Describe your solar power requirements..."
          aria-invalid={!!errors.message} aria-describedby={describe('message')} className={field} />
        <FieldError k="message" errors={errors} />
      </div>

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:gap-5">
        <button
          type="submit"
          disabled={pending}
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-8 py-4 font-medium text-cream transition hover:bg-leaf hover:text-white disabled:cursor-wait disabled:opacity-70"
        >
          {pending ? (
            <>
              Sending <LoaderCircle className="h-5 w-5 animate-spin" />
            </>
          ) : (
            <>
              Send message
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </>
          )}
        </button>
        <p aria-live="polite" className="text-sm text-ember">
          {state.status === 'error' && 'Please fix the highlighted fields.'}
        </p>
      </div>
    </form>
  );
}
