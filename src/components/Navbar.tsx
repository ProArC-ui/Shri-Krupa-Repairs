import { useState, useEffect, type MouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Wrench, ArrowUpRight, Languages } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang, t } = useLanguage();

  const navLinks = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.about, href: '#about' },
    { label: t.nav.services, href: '#services' },
    { label: t.nav.onsite, href: '#onsite-repair' },
    { label: t.nav.gallery, href: '#gallery' },
    { label: t.nav.contact, href: '#contact' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace(/^#/, '');
    const target = document.getElementById(id);
    setMobileOpen(false);
    if (target) {
      const headerOffset = 72;
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      window.history.replaceState(null, '', href);
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#101214]/95 backdrop-blur-md'
          : 'border-b border-white/5 bg-[#101214]/80 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B1A] rounded-md sm:gap-3"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#FF6B1A]/40 bg-[#191D20] text-[#FF6B1A] transition-transform duration-200 group-hover:scale-105 sm:h-10 sm:w-10">
            <Wrench className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span className="font-display text-lg font-extrabold tracking-wider text-[#F5F5F5] sm:text-2xl">
              {t.brandName}
            </span>
            <span className="hidden text-[10px] font-medium tracking-[0.14em] text-[#A8ADB2] uppercase sm:block">
              {t.brandSubtitle}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-[#A8ADB2] transition-colors hover:bg-white/5 hover:text-[#F5F5F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B1A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Language Toggle, Desktop CTA & Mobile Hamburger */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Dual Language Switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-lg border border-white/15 bg-[#191D20] p-0.5"
          >
            <Languages
              className="ml-2 hidden h-3.5 w-3.5 text-[#FF9D45] sm:block"
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`touch-manipulation rounded-md px-2.5 py-1.5 text-xs font-bold transition-colors ${
                lang === 'en'
                  ? 'accent-gradient text-[#101214]'
                  : 'text-[#A8ADB2] hover:text-[#F5F5F5]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('mr')}
              aria-pressed={lang === 'mr'}
              className={`touch-manipulation rounded-md px-2.5 py-1.5 text-xs font-bold transition-colors ${
                lang === 'mr'
                  ? 'accent-gradient text-[#101214]'
                  : 'text-[#A8ADB2] hover:text-[#F5F5F5]'
              }`}
            >
              मराठी
            </button>
          </div>

          <a
            href="#repair-form"
            className="hidden items-center gap-1.5 rounded-lg accent-gradient px-4 py-2.5 text-sm font-semibold text-[#101214] shadow-lg shadow-[#FF6B1A]/20 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9D45] sm:inline-flex"
          >
            <span>{t.nav.getService}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 touch-manipulation items-center justify-center rounded-lg border border-white/10 bg-[#191D20] text-[#F5F5F5] transition-colors hover:border-[#FF6B1A]/50 hover:text-[#FF6B1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B1A] lg:hidden sm:h-11 sm:w-11"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="border-t border-white/10 bg-[#191D20] shadow-2xl lg:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="block touch-manipulation rounded-lg px-4 py-3 text-base font-medium text-[#F5F5F5] transition-colors hover:bg-[#22272B] hover:text-[#FF9D45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B1A]"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2">
                <a
                  href="#repair-form"
                  onClick={(e) => handleLinkClick(e, '#repair-form')}
                  className="flex w-full touch-manipulation items-center justify-center gap-2 rounded-lg accent-gradient px-4 py-3 text-base font-semibold text-[#101214]"
                >
                  <span>{t.nav.getService}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
