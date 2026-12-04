import type { Metadata } from 'next';
import { PhoneCall, Mail, MapPin } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import { Accent } from '@/components/ui/SectionHeading';
import ContactForm from '@/components/ContactForm';
import { site } from '@/lib/site';
import PageTransition from '@/components/ui/PageTransition';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    "Tell us about your property and energy needs, and we'll get back to you within one business day.",
};

const details = [
  { icon: PhoneCall, label: 'Phone', value: site.phone, href: site.phoneHref },
  { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { icon: MapPin, label: 'Office', value: site.address },
];

export default function ContactPage() {
  return (
    <PageTransition>
      <>
        <PageHeader
          time="17:00"
          eyebrow="Contact us"
          title={
            <>
              Get in <Accent>touch</Accent>
            </>
          }
          description="Tell us about your property and energy needs, and we'll get back to you within one business day."
        />
        <section className="px-4 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-4">
              {details.map((d) => {
                const Icon = d.icon;
                const inner = (
                  <>
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mint text-leaf">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm text-ink/50">{d.label}</p>
                      <p className="font-medium">{d.value}</p>
                    </div>
                  </>
                );
                return d.href ? (
                  <a key={d.label} href={d.href} className="flex items-center gap-4 rounded-2xl border border-ink/[0.07] bg-surface p-5 transition hover:border-leaf">
                    {inner}
                  </a>
                ) : (
                  <div key={d.label} className="flex items-center gap-4 rounded-2xl border border-ink/[0.07] bg-surface p-5">
                    {inner}
                  </div>
                );
              })}
            </div>
            <div className="lg:col-span-8">
              <ContactForm />
            </div>
          </div>
        </section>
      </>
    </PageTransition>
  );
}
