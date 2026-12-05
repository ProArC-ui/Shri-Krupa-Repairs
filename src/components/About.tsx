import { motion } from 'framer-motion';
import { CheckCircle2, MapPin, Phone, User, Users, Wrench } from 'lucide-react';
import aboutMachineryImg from '../assets/images/about-machinery.jpg';
import { business, businessConfig } from '../config/business';

const focusPoints = [
  'Dedicated repair and maintenance for agricultural machinery, including power tillers, weeders, and oil engines.',
  'Diagnostic and mechanical support for stone cutting machines and special-purpose industrial equipment.',
  'Workshop-based servicing at Talebajar, Devgad (provisional location) along with on-site repair support across Maharashtra.',
];

export function About() {
  return (
    <section
      id="about"
      className="relative border-t border-white/5 bg-[#191D20] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#22272B] shadow-2xl">
              <img
                src={aboutMachineryImg}
                alt="Precision steel gears, bearings, and gearbox components on a machinery repair workbench"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101214] via-[#101214]/75 to-transparent p-5">
                <div className="flex items-center gap-2 text-xs font-medium text-[#FF9D45]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{businessConfig.location.fullLabel}</span>
                </div>
                <p className="mt-1 text-xs text-[#A8ADB2]">
                  Provisional workshop location — serving agricultural &amp; industrial clients across Maharashtra.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-md border border-[#FF6B1A]/30 bg-[#22272B] px-3 py-1 text-xs font-semibold tracking-wider text-[#FF9D45] uppercase">
              <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
              <span>About {businessConfig.name}</span>
            </div>

            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#F5F5F5] uppercase sm:text-4xl lg:text-5xl">
              Your Machinery.{' '}
              <span className="text-[#FF6B1A]">Our Responsibility.</span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#A8ADB2]">
              <strong className="font-semibold text-[#F5F5F5]">Shri Krupa Repairs</strong>{' '}
              provides repair and maintenance services for agricultural and special-purpose
              machinery. Whether a machine needs workshop attention or field-level
              troubleshooting, we focus on practical mechanical solutions that keep your
              equipment working reliably.
            </p>

            <ul className="mt-6 space-y-3.5">
              {focusPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6B1A]"
                    aria-hidden="true"
                  />
                  <span className="text-sm leading-relaxed text-[#F5F5F5]/90">{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#repair-form"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg accent-gradient px-5 py-2.5 text-sm font-bold text-[#101214] transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9D45]"
              >
                Schedule an Enquiry
              </a>
              <a
                href="#onsite-repair"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/15 bg-[#22272B] px-5 py-2.5 text-sm font-semibold text-[#F5F5F5] transition-colors hover:border-[#FF6B1A]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B1A]"
              >
                How On-Site Repair Works
              </a>
            </div>
          </motion.div>
        </div>

        {/* Meet Our Founders */}
        <div className="mt-16 border-t border-white/10 pt-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-md border border-[#FF6B1A]/30 bg-[#22272B] px-3 py-1 text-xs font-semibold tracking-wider text-[#FF9D45] uppercase">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Leadership</span>
            </div>
            <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#F5F5F5] uppercase sm:text-3xl">
              Meet Our <span className="text-[#FF6B1A]">Founders</span>
            </h3>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {business.founders.map((founder, index) => (
              <motion.article
                key={founder.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#22272B] p-6 shadow-lg transition-colors hover:border-[#FF6B1A]/45 sm:p-7"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  {/* Professional Photo Placeholder */}
                  <div className="relative flex h-24 w-24 shrink-0 flex-col items-center justify-center overflow-hidden rounded-xl border border-[#FF6B1A]/35 bg-[#191D20] text-[#A8ADB2]">
                    {founder.photoUrl ? (
                      <img
                        src={founder.photoUrl}
                        alt={`${founder.name}, ${founder.role} at ${business.name}`}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <>
                        <User className="h-8 w-8 text-[#FF9D45]/80" aria-hidden="true" />
                        <span className="mt-1 font-display text-xs font-bold tracking-widest text-[#A8ADB2] uppercase">
                          {founder.initials}
                        </span>
                      </>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <span className="inline-block rounded border border-[#FF6B1A]/30 bg-[#191D20] px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-[#FF9D45] uppercase">
                      {founder.role}
                    </span>
                    <h4 className="mt-2 font-display text-2xl font-bold tracking-wide text-[#F5F5F5] uppercase">
                      {founder.name}
                    </h4>
                    <p className="mt-1.5 flex items-center gap-2 text-sm font-medium text-[#A8ADB2]">
                      <Phone className="h-3.5 w-3.5 shrink-0 text-[#FF6B1A]" aria-hidden="true" />
                      <span>{founder.mobile}</span>
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <a
                    href={founder.callLink}
                    aria-label={`Call ${founder.name} at ${founder.mobile}`}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg accent-gradient px-5 py-2.5 text-sm font-bold text-[#101214] shadow-md shadow-[#FF6B1A]/20 transition-transform hover:scale-[1.01] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9D45]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
