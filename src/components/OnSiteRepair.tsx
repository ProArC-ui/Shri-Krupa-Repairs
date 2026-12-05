import { motion } from 'framer-motion';
import { MapPin, MessageSquare, Navigation, PhoneCall, Wrench } from 'lucide-react';
import { businessConfig, getWhatsAppEntries } from '../config/business';

const steps = [
  {
    number: '01',
    title: 'Contact us',
    detail: 'Reach out via WhatsApp, phone, or the repair enquiry form.',
  },
  {
    number: '02',
    title: 'Explain the machinery problem',
    detail: 'Share the machine type, symptoms, and any fault details or photos.',
  },
  {
    number: '03',
    title: 'Share your location',
    detail: 'Provide your district and village or site location in Maharashtra.',
  },
  {
    number: '04',
    title: 'Discuss service availability',
    detail: 'We review the issue and confirm schedule feasibility for your area.',
  },
  {
    number: '05',
    title: 'Arrange the repair visit',
    detail: 'Once confirmed, we coordinate the on-site inspection and repair.',
  },
];

export function OnSiteRepair() {
  const whatsappEntries = getWhatsAppEntries();
  const onSiteMessage = `Hello ${businessConfig.name}, I would like to enquire about on-site machinery repair in Maharashtra.`;

  return (
    <section
      id="onsite-repair"
      className="relative overflow-hidden border-t border-white/5 bg-[#191D20] py-16 sm:py-20 lg:py-24"
    >
      <div className="brushed-metal pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Intro & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 rounded-md border border-[#FF6B1A]/35 bg-[#22272B] px-3 py-1 text-xs font-semibold tracking-wider text-[#FF9D45] uppercase">
              <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Maharashtra Field Service</span>
            </div>

            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#F5F5F5] uppercase sm:text-4xl lg:text-5xl">
              Expert Repairs.{' '}
              <span className="text-[#FF6B1A]">At Your Location.</span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#A8ADB2]">
              Can&apos;t bring your machinery to our workshop? Request on-site repair
              and maintenance services across Maharashtra.
            </p>

            <div className="mt-6 rounded-xl border border-white/10 bg-[#22272B] p-4 text-sm text-[#A8ADB2]">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B1A]" aria-hidden="true" />
                <p>
                  On-site visits are coordinated based on machine type, fault details,
                  and schedule availability for your district in Maharashtra.
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3">
              <div className="grid gap-3 sm:grid-cols-2">
                {whatsappEntries.map((entry, idx) => (
                  <a
                    key={entry.raw}
                    href={entry.buildUrl(onSiteMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg accent-gradient px-4 py-3 text-sm font-bold text-[#101214] shadow-lg shadow-[#FF6B1A]/20 transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9D45]"
                  >
                    <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      WhatsApp {idx + 1} ({entry.display})
                    </span>
                  </a>
                ))}
              </div>

              <a
                href="#repair-form"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#22272B] px-5 py-3 text-sm font-semibold text-[#F5F5F5] transition-colors hover:border-[#FF6B1A]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B1A]"
              >
                <PhoneCall className="h-4 w-4 text-[#FF9D45]" aria-hidden="true" />
                <span>Fill Enquiry Form</span>
              </a>
            </div>
          </motion.div>

          {/* Right 5-Step Process */}
          <div className="lg:col-span-7">
            <div className="grid gap-3.5 sm:grid-cols-1">
              {steps.map((step, idx) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.07 }}
                  className="flex items-start gap-4 rounded-xl border border-white/10 bg-[#22272B] p-4 sm:p-5 transition-colors hover:border-[#FF6B1A]/40"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#FF6B1A]/40 bg-[#191D20] font-display text-lg font-extrabold text-[#FF6B1A]">
                    {step.number}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold tracking-wide text-[#F5F5F5] uppercase">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#A8ADB2]">{step.detail}</p>
                  </div>
                  <Wrench
                    className="ml-auto hidden h-4 w-4 shrink-0 self-center text-white/15 sm:block"
                    aria-hidden="true"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
