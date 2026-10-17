/**
 * ============================================
 * protocol.js — the AeroNyx Protocol page
 * ============================================
 * [GEO 2026-10-10 by Claude] One accurate, citable account of the protocol: what
 * it is, what is built (and how far each part has got), who can see what today,
 * the honest limits, and where the source lives.
 *
 * Why it exists: answer engines and people otherwise rebuild "how AeroNyx works"
 * from marketing pages. This page is the page we want quoted. It therefore says
 * the uncomfortable parts first-hand (AeroNyx runs every production node; the
 * backend sees chat metadata; Nyxi chats are stored unencrypted; the VPN node
 * sees destinations; onion routing is opt-in).
 *
 * Sections, in the order a sceptical reader asks:
 *   1. Hero         — one-sentence definition + status facts (incl. last reviewed)
 *   2. Built        — eight mechanisms, each with a status chip and source link
 *   3. See          — who can see what, today
 *   4. Central      — the honest centralization statement
 *   5. Limits       — what this does not claim
 *   6. Open         — what is and is not open source, with links
 *   7. Faq          — seven questions, FAQPage + TechArticle JSON-LD
 *   8. ClosingCta   — shared with the homepage
 *
 * Copy: lib/i18n-protocol.js (own sections), lib/i18n-nightglass.js (closing band).
 * Link targets live here, not in the copy, so translations cannot break them.
 * ============================================
 */

import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';

import SEO from '../components/ui/SEO';
import Container from '../components/ui/Container';
import SiteHeader from '../components/layout/SiteHeader';
import Footer from '../components/layout/Footer';
import ClosingCta from '../components/sections/ClosingCta';
import { DEFAULT_LOCALE } from '../lib/i18n';
import { getNightglassCopy } from '../lib/i18n-nightglass';
import { getProtocolCopy, PROTOCOL_LAST_REVIEWED } from '../lib/i18n-protocol';

const ProtocolBackground = dynamic(
  () => import('../components/ui/ProtocolBackground'),
  {
    ssr: false,
    suspense: true,
    loading: () => <div className="fixed inset-0" style={{ background: 'var(--surface-0, #06060E)' }} />,
  }
);

const REPO = 'https://github.com/AeroNyxNetwork/AeroNyx';
const DOCS = 'https://docs.aeronyx.network';

// One link per mechanism, same order as `built.items` in the copy.
const SOURCE_LINKS = [
  `${DOCS}/en/docs/central-chat-https-api-v1`,
  `${REPO}/tree/main/crates/aeronyx-server`,
  `${REPO}/blob/main/crates/aeronyx-core/src/protocol/onion.rs`,
  `${REPO}/blob/main/crates/aeronyx-core/src/protocol/discovery.rs`,
  `${REPO}/tree/main/crates/aeronyx-node-tls`,
  `${REPO}/tree/main/crates/aeronyx-blind-issuer`,
  `${REPO}/tree/main/crates/aeronyx-transport`,
  `${DOCS}/en/docs/what-is-aeronyx`,
  `${REPO}/blob/main/docs/memchain-node-blind-refactor.md`,
];

const OPEN_LINKS = [
  REPO,
  `${REPO}/tree/main/docs`,
  DOCS,
  'mailto:hi@aeronyx.network',
];

const buildStructuredData = (copy, canonicalUrl) => {
  const faq = (copy.faq.items || [])
    .filter((item) => item.q && item.a)
    .map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    }));

  return [
    {
      '@type': 'TechArticle',
      '@id': `${canonicalUrl}#article`,
      headline: copy.seo.title,
      description: copy.seo.description,
      url: canonicalUrl,
      dateModified: PROTOCOL_LAST_REVIEWED,
      author: { '@id': 'https://aeronyx.network/#organization' },
      publisher: { '@id': 'https://aeronyx.network/#organization' },
      about: [
        { '@type': 'Thing', name: 'Onion routing' },
        { '@type': 'Thing', name: 'End-to-end encryption' },
        { '@type': 'Thing', name: 'Virtual private network' },
      ],
      isBasedOn: REPO,
    },
    faq.length > 0 && {
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: faq,
    },
  ].filter(Boolean);
};

export default function ProtocolPage() {
  const { locale } = useRouter();
  const activeLocale = locale || DEFAULT_LOCALE;
  const canonicalPath = activeLocale === DEFAULT_LOCALE ? '/protocol' : `/${activeLocale}/protocol`;
  const canonicalUrl = `https://aeronyx.network${canonicalPath}`;

  const ng = getNightglassCopy(activeLocale);
  const pc = getProtocolCopy(activeLocale);

  return (
    <>
      <SEO
        title={pc.seo.title}
        description={pc.seo.description}
        canonicalUrl={canonicalUrl}
        ogImageAlt={ng.seo.ogAlt}
        keywords={ng.seo.keywords}
        extraStructuredData={buildStructuredData(pc, canonicalUrl)}
      />

      <Suspense fallback={<div className="fixed inset-0" style={{ background: 'var(--surface-0, #06060E)' }} />}>
        <ProtocolBackground />
      </Suspense>

      <SiteHeader />

      <main className="relative z-10 overflow-x-hidden pt-20 md:pt-24">
        <Hero copy={pc.hero} />
        <Built copy={pc.built} />
        <See copy={pc.see} />
        <Central copy={pc.central} />
        <Limits copy={pc.limits} />
        <OpenSource copy={pc.open} />
        <Faq copy={pc.faq} />
        <ClosingCta copy={ng} />
      </main>

      <Footer activeLocale={activeLocale} />
    </>
  );
}

const SectionHead = ({ eyebrow, title, description }) => (
  <div className="ng-section-head mx-auto max-w-2xl text-center">
    <p className="ng-eyebrow">{eyebrow}</p>
    <h2 className="mt-5 text-white">{title}</h2>
    {description && <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/58">{description}</p>}
  </div>
);

/* The definition first, then the facts a sceptic checks before reading on. */
const Hero = ({ copy }) => (
  <section className="ng-section" style={{ background: 'var(--surface-0)' }}>
    <Container>
      <div className="mx-auto max-w-3xl text-center">
        <p className="ng-eyebrow">{copy.eyebrow}</p>
        <h1 className="ng-title mt-5" style={{ fontSize: 'clamp(2rem, 4.2vw, 3.1rem)' }}>{copy.title}</h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/68 md:text-lg">{copy.lead}</p>
      </div>

      <dl className="mx-auto mt-12 grid max-w-4xl gap-px overflow-hidden rounded-ng-lg border border-white/[0.08] bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-4">
        {copy.facts.map((fact) => (
          <div key={fact.label} className="px-5 py-5" style={{ background: 'var(--surface-1)' }}>
            <dt className="text-[11px] font-medium uppercase tracking-eyebrow text-white/45">{fact.label}</dt>
            <dd className="mt-2 text-[0.95rem] font-semibold leading-snug text-white">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </Container>
  </section>
);

const STATUS_STYLE = {
  inapp: { background: 'rgba(116,98,247,0.16)', border: '1px solid rgba(165,148,255,0.45)', color: '#CFC6FF' },
  optin: { background: 'transparent', border: '1px solid rgba(255,255,255,0.28)', color: 'rgba(255,255,255,0.8)' },
  node: { background: 'transparent', border: '1px solid rgba(255,255,255,0.16)', color: 'rgba(255,255,255,0.6)' },
  dev: { background: 'transparent', border: '1px dashed rgba(255,255,255,0.28)', color: 'rgba(255,255,255,0.6)' },
};

const Built = ({ copy }) => (
  <section id="what-is-built" className="ng-section scroll-mt-20 md:scroll-mt-24" style={{ background: 'var(--surface-1)' }}>
    <Container>
      <SectionHead eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

      <ul className="mx-auto mt-12 grid max-w-6xl gap-4 md:grid-cols-2">
        {copy.items.map((item, i) => (
          <li key={item.name} className="ng-card flex flex-col p-6 md:p-7">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <h3 className="text-[1.05rem] font-semibold leading-snug text-white" style={{ letterSpacing: '-0.01em' }}>{item.name}</h3>
              <span
                className="inline-flex items-center rounded-pill px-2.5 py-[3px] text-[11px] font-medium"
                style={STATUS_STYLE[item.status] || STATUS_STYLE.node}
              >
                {copy.statusLabels[item.status]}
              </span>
            </div>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-white/60">{item.body}</p>
            {SOURCE_LINKS[i] && (
              <a
                href={SOURCE_LINKS[i]}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-[13px] font-medium text-[#A594FF] transition-colors hover:text-white md:min-h-0"
              >
                {copy.sourceLabel}
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </li>
        ))}
      </ul>
    </Container>
  </section>
);

/* Who sees what. On a phone each row is a stacked card; from md up the two
   columns sit side by side so the contrast reads at a glance. */
const See = ({ copy }) => (
  <section id="who-sees-what" className="ng-section scroll-mt-20 md:scroll-mt-24" style={{ background: 'var(--surface-0)' }}>
    <Container>
      <SectionHead eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

      <div className="ng-surface mx-auto mt-12 max-w-5xl overflow-hidden">
        {copy.rows.map((row, i) => (
          <div
            key={row.surface}
            className={`grid gap-4 p-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.3fr)_minmax(0,1.1fr)] md:gap-8 md:p-8 ${i < copy.rows.length - 1 ? 'border-b border-white/[0.07]' : ''}`}
          >
            <h3 className="text-[1.05rem] font-semibold leading-snug text-white" style={{ letterSpacing: '-0.01em' }}>{row.surface}</h3>
            <div>
              <div className="text-[11px] font-medium uppercase tracking-eyebrow text-[#A594FF]">{copy.canSee}</div>
              <p className="mt-1.5 text-sm leading-relaxed text-white/75">{row.canSee}</p>
            </div>
            <div>
              <div className="text-[11px] font-medium uppercase tracking-eyebrow text-white/45">{copy.cannotSee}</div>
              <p className="mt-1.5 text-sm leading-relaxed text-white/58">{row.cannotSee}</p>
            </div>
          </div>
        ))}
      </div>
    </Container>
  </section>
);

const Central = ({ copy }) => (
  <section className="ng-section" style={{ background: 'var(--surface-1)' }}>
    <Container>
      <div
        className="mx-auto max-w-4xl rounded-ng-lg p-7 md:p-10"
        style={{ background: 'rgba(116,98,247,0.07)', border: '1px solid rgba(165,148,255,0.28)' }}
      >
        <p className="ng-eyebrow">{copy.eyebrow}</p>
        <h2 className="mt-4 text-white" style={{ fontFamily: 'var(--font-display), var(--font-apple-ui)', fontWeight: 600, fontSize: 'clamp(1.5rem, 2.6vw, 2.1rem)', lineHeight: 1.15, letterSpacing: '-0.02em' }}>{copy.title}</h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/70">{copy.body}</p>
      </div>
    </Container>
  </section>
);

const Limits = ({ copy }) => (
  <section className="ng-section" style={{ background: 'var(--surface-0)' }}>
    <Container>
      <SectionHead eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

      <ul className="mx-auto mt-12 grid max-w-6xl gap-4 md:grid-cols-3">
        {copy.items.map((item) => (
          <li key={item.title} className="ng-card p-6">
            <h3 className="text-[1rem] font-semibold leading-snug text-white" style={{ letterSpacing: '-0.01em' }}>{item.title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-white/58">{item.body}</p>
          </li>
        ))}
      </ul>
    </Container>
  </section>
);

const OpenSource = ({ copy }) => (
  <section id="open-source" className="ng-section scroll-mt-20 md:scroll-mt-24" style={{ background: 'var(--surface-1)' }}>
    <Container>
      <SectionHead eyebrow={copy.eyebrow} title={copy.title} description={copy.body} />

      <ul className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-2">
        {copy.links.map((link, i) => (
          <li key={link.label}>
            <a
              href={OPEN_LINKS[i]}
              {...(OPEN_LINKS[i].startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="ng-card flex min-h-[56px] items-center justify-between gap-3 px-5 py-4 text-sm font-medium text-white transition-colors hover:text-[#CFC6FF]"
            >
              {link.label}
              <span aria-hidden="true" className="text-[#A594FF]">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </Container>
  </section>
);

/* Native <details>: keyboard-operable, open-able with JavaScript off, and the
   answers are in the DOM either way for crawlers. */
const Faq = ({ copy }) => (
  <section id="protocol-faq" className="ng-section scroll-mt-20 md:scroll-mt-24" style={{ background: 'var(--surface-0)' }}>
    <Container>
      <SectionHead eyebrow={copy.eyebrow} title={copy.title} />

      <div className="ng-surface mx-auto mt-12 max-w-3xl overflow-hidden">
        {copy.items.map((item, i) => (
          <details
            key={item.q}
            open={i === 0}
            className={`ng-faq group ${i < copy.items.length - 1 ? 'border-b border-white/[0.07]' : ''}`}
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-[0.95rem] font-semibold text-white md:px-8">
              {item.q}
              <span className="ng-faq-mark shrink-0 text-[#A594FF]" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </summary>
            <p className="px-6 pb-6 text-sm leading-relaxed text-white/58 md:px-8">{item.a}</p>
          </details>
        ))}
      </div>
    </Container>
  </section>
);
