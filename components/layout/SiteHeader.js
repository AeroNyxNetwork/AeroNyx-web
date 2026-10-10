/**
 * ============================================
 * File: components/layout/SiteHeader.js
 * ============================================
 * Modification Reason: v2.6 - Download client CTA alignment.
 *   Aligned the shared header's primary CTA with the homepage hero CTA:
 *   both now route users directly to the Privacy Network client access
 *   surface instead of using the broader Privacy Network product label.
 *   Desktop and mobile CTA destinations share one constant to prevent future
 *   route drift.
 *
 * Modification Reason: v2.8 - Mobile menu accessibility localization.
 *   The mobile open/close aria labels now come from lib/i18n nav copy so
 *   localized pages do not expose English-only accessibility text.
 *
 * Modification Reason: v2.9 - Mobile multilingual navigation wrapping.
 *   Mobile menu links, CTA text, and language items now allow long localized
 *   labels to wrap cleanly inside their touch targets. This avoids squeezed or
 *   clipped labels on Russian, Spanish, Japanese, Korean, Traditional Chinese,
 *   and Simplified Chinese pages without changing routes or desktop layout.
 *
 * Modification Reason: v2.10 - Nodeboard operator console entry.
 *   Added the public Nodeboard link to the shared header navigation so node
 *   operators can reach the operational console from the homepage first
 *   viewport. The download CTA remains client-focused to keep user access and
 *   operator workflows visually separate.
 *
 * Modification Reason: v2.11 - Protocol-first navigation simplification.
 *   Removed Nodeboard from the global header navigation because the homepage
 *   already exposes app/operator entry points in context. The header now stays
 *   focused on protocol, MemChain, Privacy Network, Docs, GitHub, language, and
 *   the primary client access CTA.
 *
 * Modification Reason: v2.12 - iPhone-safe mobile menu scrolling.
 *   The mobile navigation panel now has its own viewport-bounded scroll area
 *   so long localized labels plus the language grid remain reachable on small
 *   devices without pushing content below the screen.
 *
 * Modification Reason: v2.13 - Mobile menu scroll isolation.
 *   The mobile navigation now locks background page scrolling while open,
 *   uses dynamic viewport height on iOS/Android browser chrome, and closes on
 *   route changes. This makes the header feel like a deliberate product
 *   surface rather than a layer floating over a still-scrollable page.
 *
 * Modification Reason: v2.14 - Legacy client service notice.
 *   Added a localized top alert bar for the July 9 legacy-client service
 *   cutoff and latest-client download path. The notice is part of the shared
 *   header so every product page communicates the upgrade requirement without
 *   duplicating page-specific markup.
 *
 * Modification Reason: v2.15 - Alert-aware mobile menu geometry.
 *   The mobile dropdown now measures the actual alert and navbar heights
 *   before calculating its scrollable max-height. This prevents long localized
 *   alert copy from clipping the navigation panel on iOS/Android and keeps the
 *   desktop language dropdown layered above the notice.
 *
 * Modification Reason: v2.16 - Notice bar wrapping fix.
 *   The legacy-client notice no longer forces a single row at tablet widths.
 *   Badge and CTA are fixed-size, while localized message text can wrap inside
 *   the available width. This prevents Traditional Chinese and other long
 *   locale strings from being squeezed or clipped at the left edge.
 *
 * Modification Reason: v2.17 - Remove completed legacy client notice.
 *   Removed the temporary service-cutoff notice after the client migration
 *   completed. Navigation now returns to the standard single header bar while
 *   preserving the existing mobile menu scroll isolation and language menu
 *   layering.
 *
 * Modification Reason: v2.18 - Protocol subnavigation.
 *   [PRIVACY-COORDINATION 2026-07-27 by Codex] Protocol now opens a compact,
 *   accessible subnavigation for the homepage overview and the dedicated
 *   Verifiable Coordination Ledger page. Desktop click-away/Escape behavior,
 *   mobile 44px touch targets, locale-aware routes, and the existing client
 *   CTA remain intact.
 *
 * Historical Notes:
 * v2.5 - Source cleanup and protocol naming alignment.
 *   Renamed the shared navigation component so the active codebase matches
 *   the current protocol-first product story.
 *   Active-route presentation, Escape-to-close behavior, CTA hit areas, and
 *   mobile language tap geometry are preserved.
 *
 * Historical Notes:
 * v2.3 - Apple-grade language menu and link polish.
 *   Language menu items now keep 44px touch geometry and the brand link has a
 *   stable hit area, improving desktop hover paths and tablet/mobile taps
 *   without changing navigation routes.
 *
 * v2.2 - Apple-grade responsive header polish.
 *   Desktop navigation now starts at the lg breakpoint instead of md so iPad
 *   and narrow tablet widths use the mobile menu rather than squeezing long
 *   protocol/product labels into one row. CTA/link tap targets keep the
 *   44px minimum interaction geometry.
 *
 *   v2.1 - Protocol-first navigation restructure.
 *   The homepage now focuses on the AeroNyx protocol layer, while MemChain
 *   and Privacy Network live on dedicated secondary pages. Header links use
 *   Next.js Link for internal routes so locale prefixes remain compatible.
 *
 * Main Functionality:
 *   - Shared responsive site header, language menu, internal navigation,
 *     external documentation/GitHub links, and Privacy Network CTA.
 *
 * Dependencies:
 *   - lib/i18n nav labels for all configured locales.
 *   - next/link and next/router for locale-aware internal routing.
 *
 * Important Note for Next Developer:
 *   - The download CTA opens DownloadsModal in place. It used to be a Link to
 *     /privacy-network#privacy-access, which meant a visitor who clicked
 *     "Download" got a page navigation and a scroll, then still had to find a
 *     button to reach the actual downloads — and on the homepage it looked
 *     simply broken, because nothing happened where a modal was expected.
 *     Every other download entry on the site (hero, wallet panel, closing CTA,
 *     Privacy Network section) opens the same modal; the header now matches.
 *     If you point this back at a page anchor, you are re-introducing that.
 *   - The v2.6 note that used to sit here ("do not point the CTA back to a
 *     homepage download anchor") was about the old homepage #download section,
 *     which no longer exists. The modal is the destination now.
 *
 * Last Modified: v2.5 - Renamed active header component to SiteHeader
 * Last Modified: v2.6 - Download client CTA alignment
 * Last Modified: v2.9 - Mobile multilingual navigation wrapping
 * Last Modified: v2.10 - Nodeboard operator console navigation
 * Last Modified: v2.11 - Protocol-first navigation simplification
 * Last Modified: v2.12 - iPhone-safe mobile menu scrolling
 * Last Modified: v2.13 - Mobile menu scroll isolation
 * Last Modified: v2.14 - Legacy client service notice
 * Last Modified: v2.15 - Alert-aware mobile menu geometry
 * Last Modified: v2.16 - Notice bar wrapping fix
 * Last Modified: v2.17 - Remove completed legacy client notice
 * Last Modified: v2.18 - Protocol overview and ledger subnavigation
 * ============================================
 */

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';
import AeroNyxLogo from '../ui/AeroNyxLogo';
import DownloadsModal from '../ui/DownloadsModal';
import { DEFAULT_LOCALE, SUPPORTED_LOCALES, getMessages } from '../../lib/i18n';
import { getProtocolCopy } from '../../lib/i18n-protocol';

const SiteHeader = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isProtocolOpen, setIsProtocolOpen] = useState(false);
  const [showDownloads, setShowDownloads] = useState(false);
  const router = useRouter();
  const locale = router.locale || DEFAULT_LOCALE;
  const copy = getMessages(locale);
  const currentLocale = SUPPORTED_LOCALES.find((item) => item.code === locale) || SUPPORTED_LOCALES[0];
  const clientAccessLabel = copy.nav.downloadClient || copy.nav.downloads || copy.nav.privacyAccess;
  const isActiveRoute = (href) => !href.startsWith('http') && router.pathname === href;
  const desktopNavClass = (href) => (
    `relative inline-flex min-h-[44px] items-center text-[13px] font-medium transition-colors xl:text-sm ${
      isActiveRoute(href)
        ? 'text-white'
        : 'text-white/60 hover:text-white'
    }`
  );
  const mobileNavClass = (href) => (
    `flex min-h-[44px] min-w-0 items-center rounded px-3 py-2 text-base leading-snug break-words transition-colors ${
      isActiveRoute(href)
        ? 'bg-white/[0.04] text-white'
        : 'text-white/60 hover:bg-white/[0.03] hover:text-white'
    }`
  );
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickAway = (event) => {
      if (!event.target.closest('[data-language-menu]')) {
        setIsLanguageOpen(false);
      }
      if (!event.target.closest('[data-protocol-menu]')) {
        setIsProtocolOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickAway);
    return () => document.removeEventListener('mousedown', handleClickAway);
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key !== 'Escape') return;
      setIsLanguageOpen(false);
      setIsProtocolOpen(false);
      setIsOpen(false);
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const previousOverscrollBehavior = document.body.style.overscrollBehavior;

    document.body.style.overflow = 'hidden';
    document.body.style.overscrollBehavior = 'contain';

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.overscrollBehavior = previousOverscrollBehavior;
    };
  }, [isOpen]);

  useEffect(() => {
    const closeTransientNavigation = () => {
      setIsOpen(false);
      setIsLanguageOpen(false);
      setIsProtocolOpen(false);
    };

    router.events?.on('routeChangeStart', closeTransientNavigation);
    return () => router.events?.off('routeChangeStart', closeTransientNavigation);
  }, [router.events]);

  // [PRIVACY-COORDINATION 2026-07-27 by Codex] Keep the primary row compact:
  // Protocol owns its overview/detail child routes; product pages remain peers.
  const navLinks = [
    { href: "/memchain", label: copy.nav.memchain || 'MemChain' },
    { href: "/privacy-network", label: copy.nav.privacyNetwork || 'Privacy Network' },
    { href: "https://docs.aeronyx.network/", label: copy.nav.docs, external: true },
    { href: "https://github.com/AeroNyxNetwork", label: copy.nav.github, external: true }
  ];
  const protocolCopy = copy.privacyCoordination || {};
  // [GEO 2026-10-10 by Claude] The first protocol-menu entry now opens /protocol (the accurate
  // account of what is built and who sees what); it used to point at the homepage with the
  // retired "encrypted coordination layer" blurb.
  const protocolPageCopy = getProtocolCopy(locale);
  const protocolSubLinks = [
    {
      href: '/protocol',
      label: protocolPageCopy.nav.label,
      detail: protocolPageCopy.nav.detail,
    },
    {
      href: '/privacy-coordination',
      label: protocolCopy.navLabel || 'Verifiable Coordination Ledger',
      detail: protocolCopy.navDetail || 'Proof for blind decentralized infrastructure',
    },
  ];
  const protocolActive = ['/protocol', '/privacy-coordination'].includes(router.pathname);
  
  // Handle smooth scrolling for internal links
  const handleNavClick = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false); // Close mobile menu
      }
    }
  };
  
  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', damping: 20, stiffness: 100 }}
    >
      {/* Background that appears on scroll */}
      <motion.div 
        className="absolute inset-0 backdrop-blur-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: scrolled ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="absolute inset-0" style={{ background: 'rgba(6,6,14,0.72)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)' }} />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-white/10" />
      </motion.div>
      
      {/* Navbar content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-[4.5rem]">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" locale={locale} className="flex min-h-[44px] items-center space-x-2">
              <AeroNyxLogo width={32} height={32} />
              <span className="text-lg font-semibold tracking-tight lg:text-xl">AeroNyx</span>
            </Link>
          </div>
          
          {/* Desktop navigation */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-7">
            <nav className="flex items-center gap-3 xl:gap-5">
              <div className="relative" data-protocol-menu>
                <button
                  type="button"
                  className={`relative inline-flex min-h-[44px] items-center gap-1.5 text-[13px] font-medium transition-colors xl:text-sm ${
                    protocolActive ? 'text-white' : 'text-white/60 hover:text-white'
                  }`}
                  aria-expanded={isProtocolOpen}
                  aria-haspopup="menu"
                  aria-controls="protocol-menu"
                  onClick={() => {
                    setIsProtocolOpen((value) => !value);
                    setIsLanguageOpen(false);
                  }}
                >
                  {copy.nav.protocol || 'Protocol'}
                  <span
                    aria-hidden="true"
                    className={`text-[10px] text-white/35 transition-transform duration-fast ${isProtocolOpen ? 'rotate-180' : ''}`}
                  >
                    ▾
                  </span>
                  {protocolActive && (
                    <span aria-hidden="true" className="absolute -bottom-px left-0 h-px w-full bg-brand-light/80" />
                  )}
                </button>
                <div
                  id="protocol-menu"
                  role="menu"
                  aria-hidden={!isProtocolOpen}
                  className={`absolute left-0 top-full z-30 w-72 pt-3 transition-all ${
                    isProtocolOpen
                      ? 'visible pointer-events-auto opacity-100'
                      : 'invisible pointer-events-none opacity-0'
                  }`}
                >
                  <div className="rounded-ng-md border border-white/10 bg-[#0D0D1C]/95 p-2 shadow-2xl shadow-black/40">
                    {protocolSubLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        locale={locale}
                        role="menuitem"
                        tabIndex={isProtocolOpen ? 0 : -1}
                        onClick={() => setIsProtocolOpen(false)}
                        className={`block min-h-[56px] px-3 py-2.5 transition-colors ${
                          isActiveRoute(item.href)
                            ? 'bg-white/[0.05] text-white'
                            : 'text-white/62 hover:bg-white/[0.03] hover:text-white'
                        }`}
                      >
                        <span className="block break-words text-sm leading-snug">{item.label}</span>
                        <span className="mt-1 block break-words text-xs leading-relaxed text-white/36">
                          {item.detail}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
              {navLinks.map((link) => (
                link.external ? (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={desktopNavClass(link.href)}
                  >
                    {link.label}
                  </a>
                ) : link.href.startsWith('#') ? (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={desktopNavClass(link.href)}
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    locale={locale}
                    aria-current={isActiveRoute(link.href) ? 'page' : undefined}
                    className={desktopNavClass(link.href)}
                  >
                    {link.label}
                    {isActiveRoute(link.href) && (
                      <span aria-hidden="true" className="absolute -bottom-px left-0 h-px w-full bg-brand-light/80" />
                    )}
                  </Link>
                )
              ))}
            </nav>
            
            <div className="relative" data-language-menu>
              <button
                className="min-h-[44px] px-3 py-2 text-xs uppercase tracking-eyebrow text-white/60 transition-colors hover:text-white xl:text-sm"
                aria-label={copy.nav.language}
                aria-expanded={isLanguageOpen}
                aria-haspopup="menu"
                aria-controls="language-menu"
                onClick={() => {
                  setIsLanguageOpen((value) => !value);
                  setIsProtocolOpen(false);
                }}
              >
                {currentLocale.short}
              </button>
              <div className={`absolute right-0 top-full z-30 w-44 pt-3 transition-all ${
                isLanguageOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
              }`}>
                <div id="language-menu" role="menu" className="rounded-ng-md border border-white/10 bg-[#0D0D1C]/95 p-2 shadow-2xl shadow-black/40">
                  {SUPPORTED_LOCALES.map((item) => (
                    <Link
                      key={item.code}
                      href={router.asPath || '/'}
                      locale={item.code}
                      onClick={() => setIsLanguageOpen(false)}
                      role="menuitem"
                      className={`flex min-h-[44px] items-center px-3 py-2 text-sm transition-colors ${
                        item.code === locale ? 'text-white' : 'text-white/50 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.985 }}
              >
                <button
                  type="button"
                  onClick={() => setShowDownloads(true)}
                  className="relative z-10 flex min-h-[44px] items-center rounded-pill bg-nyx px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(116,98,247,0.28)] transition-colors hover:bg-[#7F6EFF] xl:px-6"
                >
                  {clientAccessLabel}
                </button>
              </motion.div>
            </div>
          </div>
          
          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              className="p-2 text-white/60 hover:text-white min-w-[44px] min-h-[44px] flex items-center justify-center"
              onClick={() => {
                setIsOpen(!isOpen);
                setIsLanguageOpen(false);
                setIsProtocolOpen(false);
              }}
              aria-label={isOpen ? (copy.nav.closeMenu || 'Close menu') : (copy.nav.openMenu || 'Open menu')}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {isOpen ? (
                  <path d="M18 6L6 18M6 6l12 12" />
                ) : (
                  <path d="M4 8h16M4 16h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile navigation menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            className="lg:hidden relative z-20"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="absolute inset-0 bg-[#06060E]/95 backdrop-blur-xl" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-white/10" />
            
            <nav className="relative z-10 flex max-h-[calc(100dvh-4rem)] flex-col space-y-3 overflow-y-auto overscroll-contain p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
              <div className="border-b border-white/10 pb-3">
                <div className="px-3 pb-2 text-[10px] uppercase leading-4 tracking-eyebrow text-white/38">
                  {copy.nav.protocol || 'Protocol'}
                </div>
                <div className="grid gap-1">
                  {protocolSubLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      locale={locale}
                      onClick={() => setIsOpen(false)}
                      aria-current={isActiveRoute(item.href) ? 'page' : undefined}
                      className={mobileNavClass(item.href)}
                    >
                      <span className="min-w-0">
                        <span className="block break-words">{item.label}</span>
                        <span className="mt-0.5 block break-words text-xs leading-relaxed text-white/35">
                          {item.detail}
                        </span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
              {navLinks.map((link) => (
                link.external ? (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsOpen(false)}
                    className={mobileNavClass(link.href)}
                  >
                    {link.label}
                  </a>
                ) : link.href.startsWith('#') ? (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={mobileNavClass(link.href)}
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    locale={locale}
                    onClick={() => setIsOpen(false)}
                    aria-current={isActiveRoute(link.href) ? 'page' : undefined}
                    className={mobileNavClass(link.href)}
                  >
                    {link.label}
                  </Link>
                )
              ))}
              
              <button
                type="button"
                onClick={() => { setIsOpen(false); setShowDownloads(true); }}
                className="mt-2 flex min-h-[48px] w-full min-w-0 items-center justify-center break-words rounded-pill bg-nyx px-4 py-3 text-center font-semibold leading-snug text-white transition-colors hover:bg-[#7F6EFF]"
              >
                {clientAccessLabel}
              </button>

              <div className="grid grid-cols-2 gap-2 pt-2">
                {SUPPORTED_LOCALES.map((item) => (
                  <Link
                    key={item.code}
                    href={router.asPath || '/'}
                    locale={item.code}
                    onClick={() => setIsOpen(false)}
                    className={`flex min-h-[44px] min-w-0 items-center rounded-sm border px-3 py-2 text-sm leading-snug break-words transition-colors ${
                      item.code === locale
                        ? 'border-white/30 text-white'
                        : 'border-white/10 text-white/50 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <DownloadsModal isOpen={showDownloads} onClose={() => setShowDownloads(false)} />
    </motion.header>
  );
};

export default SiteHeader;
