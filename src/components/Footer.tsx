import { MapPin, Wrench, MessageSquare, Phone } from 'lucide-react';
import {
  businessConfig,
  getPhoneEntries,
  getWhatsAppEntries,
  hasConfiguredPhone,
} from '../config/business';

export function Footer() {
  const phoneEntries = getPhoneEntries();
  const whatsappEntries = getWhatsAppEntries();
  const quickWaMessage = `Hello ${businessConfig.name}, I would like to enquire about machinery repair services.`;

  return (
    <footer className="border-t border-white/10 bg-[#101214] text-[#A8ADB2]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-3 lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#FF6B1A]/40 bg-[#191D20] text-[#FF6B1A]">
                <Wrench className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-display text-xl font-bold tracking-wider text-[#F5F5F5]">
                {businessConfig.name.toUpperCase()}
              </span>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#A8ADB2]">
              Agricultural and industrial machinery repair and maintenance services.
              Workshop support in Devgad, Sindhudurg and on-site service across Maharashtra.
            </p>
            <div className="flex items-start gap-2 text-xs text-[#A8ADB2]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B1A]" aria-hidden="true" />
              <span>
                {businessConfig.location.fullLabel}
                <span className="ml-1.5 text-[#FF9D45]">(Provisional workshop location)</span>
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-wider text-[#F5F5F5] uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#home" className="transition-colors hover:text-[#FF9D45]">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-[#FF9D45]">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-[#FF9D45]">
                  Services
                </a>
              </li>
              <li>
                <a href="#onsite-repair" className="transition-colors hover:text-[#FF9D45]">
                  On-site Repair
                </a>
              </li>
              <li>
                <a href="#gallery" className="transition-colors hover:text-[#FF9D45]">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-[#FF9D45]">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Channels */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-wider text-[#F5F5F5] uppercase">
              Service Channels
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href="#repair-form"
                  className="inline-flex items-center gap-2 text-[#F5F5F5] transition-colors hover:text-[#FF9D45]"
                >
                  <Wrench className="h-4 w-4 text-[#FF6B1A]" aria-hidden="true" />
                  <span>Request a Repair</span>
                </a>
              </li>
              {whatsappEntries.map((entry, idx) => (
                <li key={entry.raw}>
                  <a
                    href={entry.buildUrl(quickWaMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#FF9D45]"
                  >
                    <MessageSquare className="h-4 w-4 text-[#FF6B1A]" aria-hidden="true" />
                    <span>
                      WhatsApp {idx + 1}: {entry.display}
                    </span>
                  </a>
                </li>
              ))}
              {hasConfiguredPhone() && phoneEntries.length > 0 ? (
                phoneEntries.map((entry) => (
                  <li key={entry.href}>
                    <a
                      href={entry.href}
                      className="inline-flex items-center gap-2 transition-colors hover:text-[#FF9D45]"
                    >
                      <Phone className="h-4 w-4 text-[#FF6B1A]" aria-hidden="true" />
                      <span>{entry.display}</span>
                    </a>
                  </li>
                ))
              ) : (
                <li>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-[#A8ADB2] transition-colors hover:text-[#FF9D45]"
                  >
                    <Phone className="h-4 w-4 text-[#FF6B1A]" aria-hidden="true" />
                    <span>Phone: {businessConfig.contact.phoneDisplay}</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#A8ADB2] sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {businessConfig.name}. Serving agricultural &amp;
            industrial machinery across Maharashtra.
          </p>
          <p className="text-[#A8ADB2]/80">
            Workshop address &amp; contact numbers configurable via central config.
          </p>
        </div>
      </div>
    </footer>
  );
}
