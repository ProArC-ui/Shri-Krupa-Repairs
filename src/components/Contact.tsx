import { Clock, ExternalLink, MapPin, MessageSquare, Phone } from 'lucide-react';
import {
  businessConfig,
  getPhoneEntries,
  getWhatsAppEntries,
  hasConfiguredPhone,
  hasConfiguredWhatsApp,
} from '../config/business';

export function Contact() {
  const phoneEntries = getPhoneEntries();
  const whatsappEntries = getWhatsAppEntries();
  const waMessage = `Hello ${businessConfig.name}, I would like to enquire about machinery repair services.`;

  return (
    <section
      id="contact"
      className="relative border-t border-white/5 bg-[#191D20] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#FF9D45] uppercase">
            Get in Touch
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F5F5F5] uppercase sm:text-4xl">
            Workshop &amp; <span className="text-[#FF6B1A]">Contact Details</span>
          </h2>
          <p className="mt-3 text-sm text-[#A8ADB2] sm:text-base">
            Reach out to discuss workshop repairs in Devgad or on-site machinery
            service across Maharashtra.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left Business Info Card */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-xl border border-white/10 bg-[#22272B] p-6 space-y-5">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#A8ADB2] uppercase">
                  Business
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-[#F5F5F5]">
                  {businessConfig.name}
                </p>
                <p className="mt-1 text-sm text-[#A8ADB2]">
                  Service Coverage: <span className="text-[#F5F5F5]">Maharashtra</span>
                </p>
              </div>

              <div className="border-t border-white/10 pt-4">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6B1A]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#F5F5F5]">
                      {businessConfig.location.fullLabel}
                    </p>
                    <p className="mt-1 text-xs text-[#FF9D45]">
                      {businessConfig.location.provisionalNote}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6B1A]"
                    aria-hidden="true"
                  />
                  <div className="w-full">
                    <p className="text-sm font-semibold text-[#F5F5F5]">
                      Business Hours
                    </p>
                    {businessConfig.contact.hours.length > 0 ? (
                      <ul className="mt-1.5 space-y-1 text-xs text-[#A8ADB2]">
                        {businessConfig.contact.hours.map((row) => (
                          <li key={row.day} className="flex justify-between gap-3">
                            <span className="text-[#F5F5F5]/90">{row.day}</span>
                            <span>{row.time}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-1 text-xs text-[#A8ADB2]">
                        {businessConfig.contact.hoursStatus}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Action CTAs */}
              <div className="flex flex-col gap-3 border-t border-white/10 pt-4">
                {hasConfiguredPhone() && phoneEntries.length > 0 ? (
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {phoneEntries.map((entry) => (
                      <a
                        key={entry.href}
                        href={entry.href}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#191D20] px-3 py-2.5 text-sm font-semibold text-[#F5F5F5] transition-colors hover:border-[#FF6B1A]"
                      >
                        <Phone className="h-4 w-4 shrink-0 text-[#FF6B1A]" aria-hidden="true" />
                        <span>Call {entry.display}</span>
                      </a>
                    ))}
                  </div>
                ) : (
                  <a
                    href="#repair-form"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#191D20] px-4 py-2.5 text-sm font-semibold text-[#F5F5F5] transition-colors hover:border-[#FF6B1A]"
                  >
                    <Phone className="h-4 w-4 text-[#FF6B1A]" aria-hidden="true" />
                    <span>Phone: {businessConfig.contact.phoneDisplay}</span>
                  </a>
                )}

                {hasConfiguredWhatsApp() && whatsappEntries.length > 0 && (
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {whatsappEntries.map((entry, idx) => (
                      <a
                        key={entry.raw}
                        href={entry.buildUrl(waMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg accent-gradient px-3 py-2.5 text-sm font-bold text-[#101214] transition-transform hover:scale-[1.01]"
                      >
                        <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>
                          WhatsApp {idx + 1} ({entry.display})
                        </span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Map Embed */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#22272B]">
              <div className="relative min-h-[300px] flex-1 bg-[#101214]">
                <iframe
                  title="Provisional workshop area map: Talebajar, Devgad, Sindhudurg, Maharashtra"
                  src={businessConfig.location.mapsEmbedUrl}
                  loading="lazy"
                  className="h-full min-h-[300px] w-full border-0 contrast-[1.02]"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-3.5 text-xs text-[#A8ADB2]">
                <span>Area preview: Talebajar, Devgad, Sindhudurg (provisional)</span>
                <a
                  href={businessConfig.location.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#FF9D45] hover:text-[#FF6B1A]"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
