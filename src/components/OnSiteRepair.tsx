import { motion } from 'framer-motion';
import { MapPin, MessageSquare, Navigation, PhoneCall, Wrench } from 'lucide-react';
import { businessConfig, getWhatsAppEntries } from '../config/business';
import { useLanguage } from '../i18n/LanguageContext';

export function OnSiteRepair() {
  const { t } = useLanguage();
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
              <span>{t.onsite.badge}</span>
            </div>

            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#F5F5F5] uppercase sm:text-4xl lg:text-5xl">
              {t.onsite.titleStart}{' '}
              <span className="text-[#FF6B1A]">{t.onsite.titleAccent}</span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#A8ADB2]">
              {t.onsite.description}
            </p>

            <div className="mt-6 rounded-xl border border-white/10 bg-[#22272B] p-4 text-sm text-[#A8ADB2]">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B1A]" aria-hidden="true" />
                <p>{t.onsite.note}</p>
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
                      {t.onsite.whatsappLabel} {idx + 1} ({entry.display})
                    </span>
                  </a>
                ))}
              </div>

              <a
                href="#repair-form"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#22272B] px-5 py-3 text-sm font-semibold text-[#F5F5F5] transition-colors hover:border-[#FF6B1A]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B1A]"
              >
                <PhoneCall className="h-4 w-4 text-[#FF9D45]" aria-hidden="true" />
                <span>{t.onsite.fillForm}</span>
              </a>
            </div>
          </motion.div>

          {/* Right 5-Step Process */}
          <div className="lg:col-span-7">
            <div className="grid gap-3.5 sm:grid-cols-1">
              {t.onsite.steps.map((step, idx) => {
                const number = String(idx + 1).padStart(2, '0');
                return (
                  <motion.div
                    key={number}
                    initial={{ opacity: 0, x: 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.07 }}
                    className="flex items-start gap-4 rounded-xl border border-white/10 bg-[#22272B] p-4 sm:p-5 transition-colors hover:border-[#FF6B1A]/40"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#FF6B1A]/40 bg-[#191D20] font-display text-lg font-extrabold text-[#FF6B1A]">
                      {number}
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
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
