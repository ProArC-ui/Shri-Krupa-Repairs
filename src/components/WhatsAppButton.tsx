import { useState } from 'react';
import { MessageSquare, X } from 'lucide-react';
import { businessConfig, getWhatsAppEntries } from '../config/business';
import { useLanguage } from '../i18n/LanguageContext';

export function WhatsAppButton() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const whatsappEntries = getWhatsAppEntries();
  const quickMessage = `Hello ${businessConfig.name}, I would like to enquire about a machinery repair.`;

  if (whatsappEntries.length <= 1) {
    const entry = whatsappEntries[0];
    return (
      <a
        href={entry ? entry.buildUrl(quickMessage) : 'https://wa.me/'}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.floatingWa.label}
        className="fixed right-5 bottom-5 z-40 inline-flex h-13 touch-manipulation items-center gap-2.5 rounded-full accent-gradient px-5 text-sm font-bold text-[#101214] shadow-xl shadow-[#FF6B1A]/30 transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9D45]"
      >
        <MessageSquare className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline">{t.floatingWa.label}</span>
      </a>
    );
  }

  return (
    <div className="fixed right-5 bottom-5 z-40 flex flex-col items-end gap-2.5">
      {open && (
        <div
          role="dialog"
          aria-label={t.floatingWa.selectTitle}
          className="w-64 rounded-xl border border-white/15 bg-[#191D20] p-3 shadow-2xl"
        >
          <p className="px-2 pb-2 text-xs font-semibold tracking-wider text-[#A8ADB2] uppercase">
            {t.floatingWa.selectTitle}
          </p>
          <div className="space-y-2">
            {whatsappEntries.map((entry, idx) => (
              <a
                key={entry.raw}
                href={entry.buildUrl(quickMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-lg border border-white/10 bg-[#22272B] px-3 py-2.5 text-sm font-semibold text-[#F5F5F5] transition-colors hover:border-[#FF6B1A] hover:text-[#FF9D45]"
              >
                <span className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-[#FF6B1A]" aria-hidden="true" />
                  <span>{entry.display}</span>
                </span>
                <span className="text-[11px] font-medium text-[#A8ADB2]">#{idx + 1}</span>
              </a>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={t.floatingWa.label}
        className="inline-flex h-13 touch-manipulation items-center gap-2.5 rounded-full accent-gradient px-5 text-sm font-bold text-[#101214] shadow-xl shadow-[#FF6B1A]/30 transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9D45]"
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <MessageSquare className="h-5 w-5" aria-hidden="true" />
        )}
        <span className="hidden sm:inline">{t.floatingWa.label}</span>
      </button>
    </div>
  );
}
