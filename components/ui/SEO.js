import Head from 'next/head';
import { DEFAULT_LOCALE, SUPPORTED_LOCALES } from '../../lib/i18n';

/**
 * ============================================
 * File Creation/Modification Notes
 * ============================================
 * File Purpose:
 *   Shared SEO metadata component for AeroNyx website pages.
 *
 * Modification Reason: v1.2 - Decentralized node keyword alignment.
 *   Replaced implementation-language fallback keywords with public product
 *   wording so metadata describes open decentralized nodes rather than the
 *   underlying implementation language.
 *
 * Modification Reason: v1.3 - Multilingual alternate links.
 *   The shared SEO surface now emits hreflang alternates for every supported
 *   locale plus x-default. This helps search engines and AI retrieval systems
 *   connect the English, Russian, Chinese, Japanese, Korean, and Spanish
 *   versions of the same page without relying on client-side locale switches.
 *
 * Modification Reason: v1.4 - Entity structured data for GEO.
 *   Added JSON-LD Organization, WebSite, WebPage, and SoftwareApplication
 *   graph data plus Open Graph locale/site metadata. This gives AI search and
 *   traditional crawlers a consistent entity model for AeroNyx, Privacy
 *   Network, MemChain, docs, app, GitHub, and social surfaces.
 *
 * Modification Reason: v1.5 - Error-page index control.
 *   Added an explicit noIndex prop so localized 404/500 pages can keep their
 *   polished user experience while telling search engines not to index error
 *   surfaces as product content.
 *
 * Modification Reason: v1.6 - Page-specific structured data extension.
 *   Added an additive JSON-LD graph extension path so product pages can expose
 *   claim-safe FAQPage, Article, or other schema nodes while preserving the
 *   shared AeroNyx Organization, WebSite, WebPage, and SoftwareApplication
 *   graph. This improves GEO extraction without duplicating base metadata.
 *
 * Modification Reason: v1.7 - Protocol social preview metadata.
 *   Replaced the legacy logo-only Open Graph fallback with the maintained
 *   1200x630 protocol preview asset and emitted explicit image dimensions,
 *   type, secure URL, and alt text for cleaner social/AI crawler previews.
 *
 * Modification Reason: v1.8 - Localized entity descriptions.
 *   Reused the active page description inside shared JSON-LD entity nodes so
 *   localized pages do not leak English-only Organization or application copy
 *   into SEO/GEO extraction surfaces.
 *
 * Historical Notes:
 * v1.1 - Protocol-first default metadata.
 *   Replaced legacy fallback keywords with AeroNyx's current protocol narrative
 *   so future pages that do not provide explicit metadata still describe the
 *   open blind coordination layer.
 *
 * Main Functionality:
 *   - Emits title, description, keywords, canonical, Open Graph, and Twitter
 *     metadata for page-level SEO/GEO surfaces.
 *   - Emits shared JSON-LD entity graph and optional page-specific graph
 *     additions for answer-engine citation surfaces.
 *
 * Dependencies:
 *   - next/head for document metadata injection.
 *
 * Important Note for Next Developer:
 *   - Page-specific SEO props should still be preferred.
 *   - Keep fallback copy aligned with the protocol narrative: encrypted
 *     routing, encrypted messaging, private memory, and blind open protocol.
 *
 * Last Modified: v1.1 - Protocol-first default metadata
 * Last Modified: v1.2 - Decentralized node keyword alignment
 * Last Modified: v1.3 - Multilingual alternate links
 * Last Modified: v1.4 - Entity structured data for GEO
 * Last Modified: v1.5 - Error-page index control
 * Last Modified: v1.6 - Page-specific structured data extension
 * Last Modified: v1.7 - Protocol social preview metadata
 * Last Modified: v1.8 - Localized shared entity descriptions
 * ============================================
 *
 * @param {Object} props - Component props
 * @param {string} props.title - Page title
 * @param {string} props.description - Page description
 * @param {string} props.canonicalUrl - Canonical URL for the page
 * @param {string} props.ogImage - Open Graph image URL
 * @param {string} props.ogImageAlt - Open Graph image alt text
 * @param {number} props.ogImageWidth - Open Graph image width in pixels
 * @param {number} props.ogImageHeight - Open Graph image height in pixels
 * @param {string} props.ogType - Open Graph type
 * @param {Array} props.keywords - Array of keywords for the page
 * @param {Object} props.structuredData - Optional JSON-LD override
 * @param {Object|Array} props.extraStructuredData - Optional additive JSON-LD graph nodes
 * @param {boolean} props.noIndex - Whether crawlers should avoid indexing page
 */
const SITE_ORIGIN = 'https://aeronyx.network';
const ENTITY_ID = `${SITE_ORIGIN}/#organization`;
const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

const OG_LOCALE_BY_CODE = {
  en: 'en_US',
  ru: 'ru_RU',
  'zh-Hant': 'zh_TW',
  'zh-Hans': 'zh_CN',
  ja: 'ja_JP',
  ko: 'ko_KR',
  es: 'es_ES',
};

const getCanonicalUrl = (canonicalUrl) => {
  try {
    const url = new URL(canonicalUrl, SITE_ORIGIN);
    const href = url.toString();
    return href.endsWith('/') && url.pathname !== '/' ? href.slice(0, -1) : href.replace(/\/$/, '');
  } catch {
    return SITE_ORIGIN;
  }
};

const stripLocalePrefix = (pathname) => {
  const localeCodes = new Set(SUPPORTED_LOCALES.map((locale) => locale.code));
  const segments = String(pathname || '/').split('/').filter(Boolean);
  if (segments.length > 0 && localeCodes.has(segments[0])) {
    segments.shift();
  }

  return segments.length > 0 ? `/${segments.join('/')}` : '';
};

const buildLocaleUrl = (canonical, localeCode) => {
  const url = new URL(canonical, SITE_ORIGIN);
  const basePath = stripLocalePrefix(url.pathname);
  const localizedPath = localeCode === DEFAULT_LOCALE
    ? basePath
    : `/${localeCode}${basePath}`;

  return `${SITE_ORIGIN}${localizedPath}`;
};

const getLocaleFromCanonical = (canonical) => {
  const url = new URL(canonical, SITE_ORIGIN);
  const firstSegment = url.pathname.split('/').filter(Boolean)[0];
  const localeCodes = new Set(SUPPORTED_LOCALES.map((locale) => locale.code));
  return localeCodes.has(firstSegment) ? firstSegment : DEFAULT_LOCALE;
};

const ENTITY_DESCRIPTION = 'AeroNyx is a privacy network and app: encrypted messaging, a VPN, a private AI assistant and a multi-chain wallet under one key. The node software and the protocol design are open source (AGPL-3.0); the app itself is closed source.';
const ENTITY_DISAMBIGUATION = 'AeroNyx (aeronyx.network) is a privacy app and network. It is not Nyx VPN, NymVPN, Aeonix Network or the drone-delivery company AERONYX.';

const buildStructuredData = ({
  title,
  description,
  canonical,
  keywordText,
  ogImage,
}) => {
  return ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': ENTITY_ID,
      name: 'AeroNyx',
      alternateName: ['AeroNyx Network', 'AeroNyx Privacy Network'],
      url: SITE_ORIGIN,
      logo: 'https://binary.aeronyx.network/aeronyx_logo.png',
      sameAs: [
        'https://github.com/AeroNyxNetwork',
        'https://github.com/AeroNyxNetwork/AeroNyx',
        'https://twitter.com/AeroNyxNetwork',
        'https://apps.apple.com/app/id6736854944',
        'https://docs.aeronyx.network/',
        'https://app.aeronyx.network/',
      ],
      // [GEO 2026-10-10 by Claude] One stable entity description on every page (the per-page
      // description belongs on the WebPage node). Engines build the entity from this text; the
      // old per-page value made the "company" read differently on each URL and, on pages that
      // passed none, fell back to the retired "coordination layer for agents" positioning.
      description: ENTITY_DESCRIPTION,
      disambiguatingDescription: ENTITY_DISAMBIGUATION,
      slogan: 'Messages, AI and money under one key, on a network that cannot read them.',
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: SITE_ORIGIN,
      name: 'AeroNyx',
      publisher: { '@id': ENTITY_ID },
      inLanguage: SUPPORTED_LOCALES.map((locale) => locale.code),
    },
    {
      '@type': 'WebPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: title,
      description,
      keywords: keywordText,
      image: ogImage,
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ENTITY_ID },
      publisher: { '@id': ENTITY_ID },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_ORIGIN}/#aeronyx-app`,
      name: 'AeroNyx',
      alternateName: 'AeroNyx: Private AI & Secure Chat',
      applicationCategory: 'CommunicationApplication',
      operatingSystem: 'iOS, Android, macOS, Windows',
      url: SITE_ORIGIN,
      downloadUrl: `${SITE_ORIGIN}/privacy-network#privacy-access`,
      installUrl: 'https://apps.apple.com/app/id6736854944',
      sameAs: ['https://apps.apple.com/app/id6736854944'],
      softwareHelp: { '@type': 'CreativeWork', url: 'https://docs.aeronyx.network/' },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      featureList: [
        'Encrypted messaging, groups and calls',
        'VPN through AeroNyx nodes',
        'Private AI assistant (Nyx) with confidential-compute inference',
        'Multi-chain wallet whose keys stay on the device',
      ],
      description: ENTITY_DESCRIPTION,
      publisher: { '@id': ENTITY_ID },
    },
  ],
  });
};

const normalizeStructuredDataItems = (items) => {
  if (!items) {
    return [];
  }

  return (Array.isArray(items) ? items : [items]).filter(Boolean);
};

const mergeStructuredData = (baseData, extraItems) => {
  const additions = normalizeStructuredDataItems(extraItems);

  if (additions.length === 0) {
    return baseData;
  }

  const baseGraph = Array.isArray(baseData?.['@graph'])
    ? baseData['@graph']
    : normalizeStructuredDataItems(baseData);

  return {
    '@context': baseData?.['@context'] || 'https://schema.org',
    '@graph': [...baseGraph, ...additions],
  };
};

const SEO = ({ 
  title = 'AeroNyx — messages, AI and money under one key',
  description = 'One app for private messages, private AI and private money, on a network that can carry your data but cannot read it. Node software open source (AGPL-3.0).',
  canonicalUrl = 'https://aeronyx.network/',
  ogImage = 'https://aeronyx.network/og-image.png',
  ogImageAlt = 'AeroNyx — messages, AI and money under one key',
  ogImageWidth = 1200,
  ogImageHeight = 630,
  ogType = 'website',
  keywords = ['privacy network', 'encrypted messaging', 'VPN', 'private AI assistant', 'crypto wallet', 'blind relay', 'open source nodes'],
  structuredData,
  extraStructuredData,
  noIndex = false,
}) => {
  const canonical = getCanonicalUrl(canonicalUrl);
  const keywordText = Array.isArray(keywords) ? keywords.join(', ') : String(keywords || '');
  const activeLocale = getLocaleFromCanonical(canonical);
  const ogLocale = OG_LOCALE_BY_CODE[activeLocale] || OG_LOCALE_BY_CODE[DEFAULT_LOCALE];
  const jsonLd = mergeStructuredData(structuredData || buildStructuredData({
    title,
    description,
    canonical,
    keywordText,
    ogImage,
  }), extraStructuredData);
  
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywordText} />
      {noIndex && <meta name="robots" content="noindex,nofollow" />}
      
      {/* Canonical URL */}
      <link rel="canonical" href={canonical} />
      {/* [GEO 2026-10-08 by Claude] The two .map()s below used to share key={item.code}.
          next/head dedupes by key across the whole <Head>, so the og:locale:alternate
          <meta>s (processed last) evicted five of the six other-language hreflang
          <link>s: every page shipped only x-default + its own language, and the
          alternates lived only in sitemap.xml. Distinct key namespaces fix it. */}
      <link rel="alternate" hrefLang="x-default" href={buildLocaleUrl(canonical, DEFAULT_LOCALE)} />
      {SUPPORTED_LOCALES.map((item) => (
        <link
          key={`hreflang-${item.code}`}
          rel="alternate"
          hrefLang={item.code}
          href={buildLocaleUrl(canonical, item.code)}
        />
      ))}
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content="AeroNyx" />
      <meta property="og:locale" content={ogLocale} />
      {SUPPORTED_LOCALES
        .filter((item) => item.code !== activeLocale)
        .map((item) => (
          <meta
            key={`og-locale-alt-${item.code}`}
            property="og:locale:alternate"
            content={OG_LOCALE_BY_CODE[item.code] || item.code}
          />
        ))}
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:secure_url" content={ogImage} />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:width" content={String(ogImageWidth)} />
      <meta property="og:image:height" content={String(ogImageHeight)} />
      <meta property="og:image:alt" content={ogImageAlt} />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonical} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={ogImageAlt} />
      <meta name="twitter:site" content="@AeroNyxNetwork" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </Head>
  );
};

export default SEO;
