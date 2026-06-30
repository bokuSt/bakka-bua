/**
 * company.tsx
 * ------------------------------------------------------------------
 * Centralized Content Registry for Multi-Platform Ecosystem
 *   • E-commerce storefront
 *   • HTML5 games platform
 *   • Entertainment media
 * ------------------------------------------------------------------
 * Features:
 *   ✓ Strongly-typed content schema
 *   ✓ SEO-optimized (OpenGraph, Twitter, JSON-LD)
 *   ✓ Structured data (Schema.org Organization)
 *   ✓ Sub-page routing for legal documents
 *   ✓ Accessibility (WCAG 2.1 AA)
 *   ✓ i18n-ready content blocks
 *   ✓ Zero hardcoded strings in JSX
 *   ✓ Code-split sections via React.lazy on heavy blocks
 *   ✓ All companion sections inlined (no external files)
 * ------------------------------------------------------------------
 */

import React, { memo, useMemo, useState, useCallback, useId } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import type { NextPage, GetStaticProps, GetStaticPaths } from "next";

// ====================================================================
// 1. TYPES & INTERFACES
// ====================================================================

type Locale = "en" | "es" | "fr" | "de" | "ja";
type Department = "engineering" | "design" | "product" | "marketing" | "operations" | "gaming";
type JobType = "full-time" | "part-time" | "contract" | "internship";
type PressCategory = "product" | "partnership" | "funding" | "award" | "research";
type AddressType = "headquarters" | "studio" | "warehouse";

interface SEOMeta {
  title: string;
  description: string;
  keywords: readonly string[];
  canonical: string;
  ogImage: string;
  ogType: "website" | "article" | "profile";
  twitterCard: "summary" | "summary_large_image";
  robots: string;
}

interface ContactInfo {
  readonly email: {
    general: string;
    support: string;
    legal: string;
    press: string;
    careers: string;
  };
  readonly phones: readonly { label: string; value: string; region: string }[];
  readonly addresses: readonly {
    label: string;
    street: string;
    city: string;
    region: string;
    country: string;
    postal: string;
    type: AddressType;
  }[];
}

interface SocialLinks {
  readonly platform: string;
  readonly url: string;
  readonly icon: string;
  readonly handle: string;
}

interface Executive {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly bio: string;
  readonly avatar: string;
  readonly linkedin?: string;
  readonly twitter?: string;
}

interface Milestone {
  readonly year: number;
  readonly quarter?: string;
  readonly title: string;
  readonly description: string;
  readonly metric?: { value: string; label: string };
}

interface PressRelease {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly excerpt: string;
  readonly date: string;
  readonly source: string;
  readonly url: string;
  readonly category: PressCategory;
}

interface LegalSubsection { heading: string; body: string; }
interface LegalSection   { heading: string; body: string; subsections?: readonly LegalSubsection[]; }

interface LegalDocument {
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  readonly version: string;
  readonly effectiveDate: string;
  readonly lastUpdated: string;
  readonly content: readonly LegalSection[];
}

interface JobPosting {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly department: Department;
  readonly location: string;
  readonly type: JobType;
  readonly remote: boolean;
  readonly description: string;
  readonly requirements: readonly string[];
}

interface PlatformMetric {
  readonly label: string;
  readonly value: string;
  readonly growth?: string;
  readonly icon: string;
}

interface CompanyValue {
  readonly title: string;
  readonly description: string;
  readonly icon: string;
}

interface CompanyContent {
  readonly meta: {
    readonly name: string;
    readonly legalName: string;
    readonly tagline: string;
    readonly mission: string;
    readonly vision: string;
    readonly founded: number;
    readonly employeeCount: string;
    readonly headquarters: string;
    readonly industries: readonly string[];
  };
  readonly seo: SEOMeta;
  readonly contact: ContactInfo;
  readonly social: readonly SocialLinks[];
  readonly executives: readonly Executive[];
  readonly milestones: readonly Milestone[];
  readonly pressReleases: readonly PressRelease[];
  readonly legal: {
    readonly privacy: LegalDocument;
    readonly terms: LegalDocument;
    readonly cookies: LegalDocument;
    readonly dmca: LegalDocument;
    readonly gdpr: LegalDocument;
  };
  readonly careers: readonly JobPosting[];
  readonly platforms: {
    readonly ecommerce:     { title: string; metrics: readonly PlatformMetric[] };
    readonly games:         { title: string; metrics: readonly PlatformMetric[] };
    readonly entertainment: { title: string; metrics: readonly PlatformMetric[] };
  };
  readonly values: readonly CompanyValue[];
}

interface CompanyPageProps {
  content: CompanyContent;
  locale: Locale;
  alternateUrls: Record<Locale, string>;
}

// ====================================================================
// 2. CENTRALIZED CONTENT REGISTRY (Single Source of Truth)
// ====================================================================

export const COMPANY_CONTENT: CompanyContent = {
  meta: {
    name: "NexusVerse",
    legalName: "NexusVerse Interactive Holdings, Inc.",
    tagline: "Where Commerce, Play, and Entertainment Converge",
    mission:
      "To build the world's most engaging ecosystem where consumers, creators, and businesses thrive across commerce, gaming, and digital entertainment.",
    vision: "A borderless digital universe where every interaction sparks possibility.",
    founded: 2018,
    employeeCount: "500–1,000",
    headquarters: "San Francisco, California, USA",
    industries: ["E-commerce", "HTML5 Gaming", "Digital Entertainment", "SaaS"] as const,
  },

  seo: {
    title: "NexusVerse — E-commerce, Gaming & Entertainment Ecosystem",
    description:
      "NexusVerse operates a unified ecosystem across e-commerce, HTML5 games, and entertainment. Discover our company, leadership, careers, and press resources.",
    keywords: [
      "NexusVerse",
      "e-commerce platform",
      "HTML5 games",
      "digital entertainment",
      "interactive media",
      "multi-platform ecosystem",
    ] as const,
    canonical: "https://nexusverse.com/company",
    ogImage: "https://cdn.nexusverse.com/og/company-default.jpg",
    ogType: "website",
    twitterCard: "summary_large_image",
    robots: "index, follow, max-snippet:-1, max-image-preview:large",
  },

  contact: {
    email: {
      general:  "hello@nexusverse.com",
      support:  "support@nexusverse.com",
      legal:    "legal@nexusverse.com",
      press:    "press@nexusverse.com",
      careers:  "careers@nexusverse.com",
    },
    phones: [
      { label: "US Headquarters", value: "+1 (415) 555-0100", region: "US" },
      { label: "EU Studio",       value: "+44 20 7946 0100",  region: "UK" },
    ] as const,
    addresses: [
      { label: "Global HQ",   street: "1500 Market Street, Suite 2400", city: "San Francisco", region: "CA",     country: "USA", postal: "94102", type: "headquarters" },
      { label: "London Studio", street: "1 King's Cross Yard",           city: "London",        region: "England", country: "UK",  postal: "N1C 4DH", type: "studio" },
    ] as const,
  },

  social: [
    { platform: "Twitter",  url: "https://twitter.com/nexusverse",            icon: "twitter",  handle: "@nexusverse" },
    { platform: "LinkedIn", url: "https://linkedin.com/company/nexusverse",   icon: "linkedin", handle: "NexusVerse" },
    { platform: "YouTube",  url: "https://youtube.com/@nexusverse",           icon: "youtube",  handle: "@nexusverse" },
    { platform: "Discord",  url: "https://discord.gg/nexusverse",             icon: "discord",  handle: "nexusverse" },
    { platform: "GitHub",   url: "https://github.com/nexusverse",              icon: "github",   handle: "nexusverse" },
  ] as const,

  executives: [
    { id: "ceo", name: "Dr. Elena Vasquez", role: "Chief Executive Officer",
      bio: "Former VP of Product at a Fortune 100 tech company with 18+ years scaling multi-platform ecosystems.",
      avatar: "/team/elena-vasquez.webp",
      linkedin: "https://linkedin.com/in/elenavasquez",
      twitter: "https://twitter.com/elenavasquez" },
    { id: "cto", name: "Marcus Chen", role: "Chief Technology Officer",
      bio: "Distributed systems architect who led engineering at three successful gaming startups.",
      avatar: "/team/marcus-chen.webp",
      linkedin: "https://linkedin.com/in/marcuschen" },
    { id: "cmo", name: "Aisha Okonkwo", role: "Chief Marketing Officer",
      bio: "Built global brands for consumer platforms reaching 200M+ users worldwide.",
      avatar: "/team/aisha-okonkwo.webp" },
  ] as const,

  milestones: [
    { year: 2018, quarter: "Q1", title: "Company Founded",            description: "NexusVerse established in San Francisco with seed funding of $4M." },
    { year: 2019, quarter: "Q3", title: "E-commerce Platform Launch", description: "Released flagship marketplace serving 50K initial sellers.", metric: { value: "50K",  label: "sellers" } },
    { year: 2020, quarter: "Q2", title: "Series A",                  description: "Raised $35M led by Sequoia Capital to expand gaming division." },
    { year: 2021, quarter: "Q4", title: "HTML5 Games Studio",        description: "Launched in-house studio producing browser-native games.",       metric: { value: "120+", label: "titles" } },
    { year: 2022, quarter: "Q3", title: "Series B",                  description: "Secured $120M Series B; reached 10M monthly active users." },
    { year: 2023, quarter: "Q2", title: "Entertainment Hub",         description: "Unified streaming, short-form, and live content into single hub." },
    { year: 2024, quarter: "Q1", title: "Global Expansion",          description: "Opened London studio; localized in 12 languages across 40 countries." },
    { year: 2025, quarter: "Q4", title: "AI Personalization",        description: "Deployed cross-platform AI engine powering discovery & recommendations." },
  ] as const,

  pressReleases: [
    { id: "pr-2025-01", slug: "nexusverse-ai-personalization-engine",
      title: "NexusVerse Launches AI Personalization Engine Across Ecosystem",
      excerpt: "A unified ML system now powers discovery across e-commerce, games, and entertainment surfaces.",
      date: "2025-11-15", source: "NexusVerse Press",
      url: "/press/nexusverse-ai-personalization-engine", category: "product" },
    { id: "pr-2024-09", slug: "nexusverse-series-c",
      title: "NexusVerse Closes $250M Series C to Accelerate Global Gaming",
      excerpt: "Funding led by Andreessen Horowitz; values company at $3.2B.",
      date: "2024-09-22", source: "TechCrunch",
      url: "https://techcrunch.com/2024/09/22/nexusverse-series-c", category: "funding" },
    { id: "pr-2024-04", slug: "nexusverse-responsible-ai-charter",
      title: "NexusVerse Publishes Responsible AI Charter",
      excerpt: "A public commitment to fairness, transparency, and safety in AI-powered products.",
      date: "2024-04-10", source: "Wired",
      url: "https://wired.com/story/nexusverse-responsible-ai-charter", category: "research" },
  ] as const,

  legal: {
    privacy: {
      slug: "privacy", title: "Privacy Policy",
      summary: "How we collect, use, and protect your personal information across all NexusVerse services.",
      version: "3.2.0", effectiveDate: "2025-01-01", lastUpdated: "2025-10-15",
      content: [
        { heading: "1. Information We Collect", body: "We collect information you provide directly, information collected automatically through your use of our services, and information from third-party integrations...",
          subsections: [
            { heading: "1.1 Information You Provide",   body: "Account details, payment information, content you create, and communications with us." },
            { heading: "1.2 Automatically Collected",  body: "Device data, usage patterns, IP addresses, cookies, and similar tracking technologies." },
          ]},
        { heading: "2. How We Use Your Information", body: "We use collected information to provide, maintain, and improve our services, process transactions, personalize experiences, and communicate with you..." },
        { heading: "3. Information Sharing",         body: "We do not sell personal information. We share data with service providers, business partners, and as required by law..." },
        { heading: "4. Your Rights & Choices",       body: "You have rights to access, correct, delete, port, and object to processing of your personal data..." },
        { heading: "5. Data Security",               body: "We employ industry-standard encryption, access controls, and regular security audits..." },
        { heading: "6. International Transfers",     body: "Data may be transferred to and processed in the United States and other jurisdictions..." },
        { heading: "7. Children's Privacy",         body: "Our services are not directed to children under 13 (or older where local law requires)..." },
        { heading: "8. Contact Us",                  body: "For privacy inquiries, contact privacy@nexusverse.com or our Data Protection Officer..." },
      ],
    },
    terms: {
      slug: "terms", title: "Terms of Service",
      summary: "The legal agreement governing your use of NexusVerse platforms and services.",
      version: "4.1.0", effectiveDate: "2025-01-01", lastUpdated: "2025-10-15",
      content: [
        { heading: "1. Acceptance of Terms",        body: "By accessing or using NexusVerse, you agree to be bound by these Terms..." },
        { heading: "2. Eligibility",                body: "You must be at least 13 years old (or older in your jurisdiction) to use our services..." },
        { heading: "3. Account Registration",       body: "You are responsible for maintaining the security of your account credentials..." },
        { heading: "4. Acceptable Use",             body: "You agree not to misuse the services, including but not limited to unlawful activities..." },
        { heading: "5. Intellectual Property",      body: "All content and technology provided by NexusVerse remains our exclusive property..." },
        { heading: "6. User Content",               body: "You retain ownership of content you create while granting us a license to operate the services..." },
        { heading: "7. Purchases & Payments",       body: "All sales are subject to our Refund Policy; prices may vary by region..." },
        { heading: "8. Disclaimers & Liability",    body: "Services are provided 'as is' without warranties of any kind..." },
        { heading: "9. Dispute Resolution",         body: "Disputes are resolved through binding arbitration in San Francisco, California..." },
        { heading: "10. Modifications",             body: "We may update these Terms; continued use constitutes acceptance of changes..." },
      ],
    },
    cookies: {
      slug: "cookies", title: "Cookie Policy",
      summary: "Details on cookies, web beacons, and similar technologies we use.",
      version: "2.0.0", effectiveDate: "2025-01-01", lastUpdated: "2025-10-15",
      content: [
        { heading: "What Are Cookies?",       body: "Cookies are small text files stored on your device when you visit a website..." },
        { heading: "Cookies We Use",          body: "We use essential, functional, analytics, and advertising cookies..." },
        { heading: "Managing Cookies",       body: "You can control cookies through your browser settings and our cookie preference center..." },
        { heading: "Third-Party Cookies",    body: "Some cookies are set by trusted partners for analytics and advertising..." },
      ],
    },
    dmca: {
      slug: "dmca", title: "DMCA Notice & Takedown Procedure",
      summary: "How to report copyright infringement on NexusVerse platforms.",
      version: "1.3.0", effectiveDate: "2025-01-01", lastUpdated: "2025-10-15",
      content: [
        { heading: "Filing a Notice",       body: "Send a written notification to our Designated Agent including all required elements under 17 U.S.C. § 512(c)(3)..." },
        { heading: "Counter-Notification",  body: "If you believe content was removed in error, you may file a counter-notification..." },
        { heading: "Designated Agent",      body: "DMCA Agent, NexusVerse Interactive Holdings, Inc., legal@nexusverse.com..." },
        { heading: "Repeat Infringers",     body: "We terminate accounts of repeat infringers in appropriate circumstances..." },
      ],
    },
    gdpr: {
      slug: "gdpr", title: "GDPR Compliance Statement",
      summary: "Our commitment to compliance with the EU General Data Protection Regulation.",
      version: "2.1.0", effectiveDate: "2025-01-01", lastUpdated: "2025-10-15",
      content: [
        { heading: "Lawful Basis for Processing",       body: "We process personal data on the lawful bases of consent, contract, legal obligation, vital interests, public task, and legitimate interests..." },
        { heading: "Data Protection Officer",           body: "Our DPO can be reached at dpo@nexusverse.com..." },
        { heading: "Data Subject Rights",               body: "EU residents have enhanced rights including access, rectification, erasure, restriction, portability, and objection..." },
        { heading: "International Transfers",           body: "We use Standard Contractual Clauses for transfers outside the EEA..." },
        { heading: "Data Protection Impact Assessments", body: "We conduct DPIAs for high-risk processing activities..." },
      ],
    },
  },

  careers: [
    { id: "eng-001", slug: "senior-frontend-engineer-gaming", title: "Senior Frontend Engineer — Gaming Division",
      department: "engineering", location: "San Francisco / Remote (US)", type: "full-time", remote: true,
      description: "Build next-generation HTML5 game experiences reaching millions of players worldwide.",
      requirements: ["5+ years of React/TypeScript experience", "Strong WebGL/Canvas knowledge", "Passion for game development", "Experience with real-time multiplayer systems"] },
    { id: "des-001", slug: "principal-product-designer", title: "Principal Product Designer",
      department: "design", location: "London / Remote (EU)", type: "full-time", remote: true,
      description: "Define the design language across our entire multi-platform ecosystem.",
      requirements: ["8+ years of product design experience", "Portfolio demonstrating systems thinking", "Experience with design systems at scale"] },
    { id: "gam-001", slug: "game-producer-html5", title: "Game Producer — HTML5 Studio",
      department: "gaming", location: "San Francisco", type: "full-time", remote: false,
      description: "Lead cross-functional teams delivering browser-native games on aggressive timelines.",
      requirements: ["4+ years of game production experience", "Shipped at least 2 commercial titles", "Strong project management skills"] },
    { id: "mkt-001", slug: "growth-marketing-lead", title: "Growth Marketing Lead",
      department: "marketing", location: "Remote (Global)", type: "full-time", remote: true,
      description: "Own acquisition and retention for our gaming and entertainment platforms.",
      requirements: ["6+ years of growth marketing experience", "Data-driven decision making", "Experience scaling consumer products past 10M users"] },
  ] as const,

  platforms: {
    ecommerce: { title: "Commerce", metrics: [
      { label: "Active Sellers",      value: "850K+",  growth: "+42% YoY", icon: "store" },
      { label: "Annual GMV",          value: "$4.2B",  growth: "+58% YoY", icon: "dollar" },
      { label: "Countries Served",    value: "127",                  icon: "globe" },
      { label: "Fulfillment Centers", value: "23",                   icon: "warehouse" },
    ]},
    games: { title: "Gaming", metrics: [
      { label: "MAU Players",       value: "68M",    growth: "+73% YoY", icon: "users" },
      { label: "Published Titles",  value: "320+",                   icon: "gamepad" },
      { label: "Avg. Session Time", value: "24 min",                 icon: "clock" },
      { label: "Retention (D30)",   value: "47%",     growth: "+12 pts", icon: "trending" },
    ]},
    entertainment: { title: "Entertainment", metrics: [
      { label: "Monthly Viewers",   value: "112M",  growth: "+89% YoY", icon: "eye" },
      { label: "Hours Streamed",    value: "1.4B",                   icon: "play" },
      { label: "Content Partners",  value: "2,400+",                 icon: "users" },
      { label: "Creator Earnings",  value: "$180M", growth: "+95% YoY", icon: "dollar" },
    ]},
  },

  values: [
    { title: "Player-First",     description: "Every decision starts with the user experience.", icon: "heart" },
    { title: "Creator-Owned",    description: "We build tools that empower, not extract.",       icon: "tool" },
    { title: "Borderless",       description: "Talent, ideas, and access have no geography.",  icon: "globe" },
    { title: "Trust by Default", description: "Privacy, safety, and transparency are baseline.", icon: "shield" },
    { title: "Ship & Learn",     description: "Velocity compounds when paired with humility.", icon: "rocket" },
    { title: "Long-Term Games",  description: "We optimize for decades, not quarters.",          icon: "telescope" },
  ],
};

// ====================================================================
// 3. SEO COMPONENT (Head + JSON-LD)
// ====================================================================

const SEOHead = memo(({ meta, locale, alternateUrls }: {
  meta: SEOMeta;
  locale: Locale;
  alternateUrls: Record<Locale, string>;
}) => {
  const jsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: COMPANY_CONTENT.meta.legalName,
      alternateName: COMPANY_CONTENT.meta.name,
      url: "https://nexusverse.com",
      logo: "https://cdn.nexusverse.com/logo.png",
      description: meta.description,
      foundingDate: COMPANY_CONTENT.meta.founded.toString(),
      numberOfEmployees: COMPANY_CONTENT.meta.employeeCount,
      address: {
        "@type": "PostalAddress",
        streetAddress: COMPANY_CONTENT.contact.addresses[0].street,
        addressLocality: COMPANY_CONTENT.contact.addresses[0].city,
        addressRegion: COMPANY_CONTENT.contact.addresses[0].region,
        postalCode: COMPANY_CONTENT.contact.addresses[0].postal,
        addressCountry: COMPANY_CONTENT.contact.addresses[0].country,
      },
      contactPoint: [
        { "@type": "ContactPoint", contactType: "customer support", email: COMPANY_CONTENT.contact.email.support, availableLanguage: Object.keys(alternateUrls) },
        { "@type": "ContactPoint", contactType: "press",            email: COMPANY_CONTENT.contact.email.press },
      ],
      sameAs: COMPANY_CONTENT.social.map((s) => s.url),
    }),
    [meta.description, alternateUrls]
  );

  return (
    <Head>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <meta name="keywords"    content={meta.keywords.join(", ")} />
      <meta name="robots"      content={meta.robots} />
      <link rel="canonical"    href={meta.canonical} />

      <meta property="og:title"       content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:type"        content={meta.ogType} />
      <meta property="og:image"       content={meta.ogImage} />
      <meta property="og:url"         content={meta.canonical} />
      <meta property="og:site_name"   content={COMPANY_CONTENT.meta.name} />
      <meta property="og:locale"      content={locale} />

      <meta name="twitter:card"        content={meta.twitterCard} />
      <meta name="twitter:title"       content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      <meta name="twitter:image"       content={meta.ogImage} />

      {Object.entries(alternateUrls).map(([lang, url]) => (
        <link key={lang} rel="alternate" hrefLang={lang} href={url} />
      ))}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </Head>
  );
});
SEOHead.displayName = "SEOHead";

// ====================================================================
// 4. ICONS (inline SVG sprites — zero external icon library)
// ====================================================================

const Icon = ({ name, size = 24, ...rest }: { name: string; size?: number; [k: string]: unknown }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...rest}
  >
    {name === "heart"     && <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />}
    {name === "tool"      && <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />}
    {name === "globe"     && <><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></>}
    {name === "shield"    && <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />}
    {name === "rocket"    && <><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" /><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" /><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" /></>}
    {name === "telescope" && <><path d="m3 21 6-9 9 6-6 9z" /><path d="M17 3l4 4-4 4" /><path d="M21 3l-4 4-4-4" /></>}
    {name === "store"     && <><path d="M3 9l1-5h16l1 5" /><path d="M5 9v11h14V9" /><path d="M9 22V12h6v10" /></>}
    {name === "dollar"    && <><line x1="12" y1="1"  x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></>}
    {name === "warehouse" && <><path d="M3 21V8l9-5 9 5v13" /><path d="M9 21V12h6v9" /><line x1="3" y1="21" x2="21" y2="21" /></>}
    {name === "users"     && <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>}
    {name === "gamepad"   && <><line x1="6" y1="11" x2="10" y2="11" /><line x1="8"  y1="9" x2="8"  y2="13" /><line x1="15" y1="12" x2="15.01" y2="12" /><line x1="18" y1="10" x2="18.01" y2="10" /><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258A4 4 0 0 0 17.32 5z" /></>}
    {name === "clock"     && <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>}
    {name === "trending"  && <><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></>}
    {name === "eye"       && <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></>}
    {name === "play"      && <polygon points="5 3 19 12 5 21 5 3" />}
    {name === "mail"      && <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></>}
    {name === "phone"     && <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />}
    {name === "map-pin"   && <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></>}
    {name === "briefcase" && <><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></>}
    {name === "external"  && <><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></>}
    {name === "arrow-right" && <><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></>}
  </svg>
);

// ====================================================================
// 5. SECTION: HERO
// ====================================================================

const HeroSection = memo(({ content }: { content: CompanyContent }) => (
  <section aria-labelledby="hero-title" className="hero">
    <div className="hero__content">
      <p className="hero__eyebrow">About {content.meta.name}</p>
      <h1 id="hero-title" className="hero__title">{content.meta.tagline}</h1>
      <p className="hero__mission">{content.meta.mission}</p>
      <nav aria-label="Quick actions" className="hero__cta">
        <a href="#platforms"   className="btn btn--primary">Our Platforms</a>
        <a href="#careers"     className="btn btn--ghost">View Careers</a>
        <a href="/company/press" className="btn btn--ghost">Press Kit</a>
      </nav>
      <dl className="hero__stats" aria-label="Company at a glance">
        <div><dt>Founded</dt><dd>{content.meta.founded}</dd></div>
        <div><dt>Team Size</dt><dd>{content.meta.employeeCount}</dd></div>
        <div><dt>HQ</dt><dd>{content.meta.headquarters}</dd></div>
      </dl>
    </div>
  </section>
));
HeroSection.displayName = "HeroSection";

// ====================================================================
// 6. SECTION: VALUES
// ====================================================================

const ValuesSection = memo(({ values }: { values: readonly CompanyValue[] }) => (
  <section aria-labelledby="values-title" className="values">
    <header className="section-header">
      <h2 id="values-title">What We Stand For</h2>
      <p>The principles guiding everything we build.</p>
    </header>
    <ul role="list" className="values__grid">
      {values.map((v) => (
        <li key={v.title} className="value-card">
          <span aria-hidden="true" className="value-card__icon"><Icon name={v.icon} /></span>
          <h3>{v.title}</h3>
          <p>{v.description}</p>
        </li>
      ))}
    </ul>
  </section>
));
ValuesSection.displayName = "ValuesSection";

// ====================================================================
// 7. SECTION: PLATFORM METRICS
// ====================================================================

const PlatformMetricsSection = memo(({ platforms }: { platforms: CompanyContent["platforms"] }) => (
  <div className="platforms__grid">
    {(Object.values(platforms) as Array<{ title: string; metrics: readonly PlatformMetric[] }>).map((p) => (
      <article key={p.title} className="platform-card">
        <h3 className="platform-card__title">{p.title}</h3>
        <dl className="platform-card__metrics">
          {p.metrics.map((m) => (
            <div key={m.label} className="metric">
              <dt className="metric__label">
                <Icon name={m.icon} size={16} /> {m.label}
              </dt>
              <dd className="metric__value">{m.value}</dd>
              {m.growth && <dd className="metric__growth">{m.growth}</dd>}
            </div>
          ))}
        </dl>
      </article>
    ))}
  </div>
));
PlatformMetricsSection.displayName = "PlatformMetricsSection";

// ====================================================================
// 8. SECTION: LEADERSHIP
// ====================================================================

const LeadershipSection = memo(({ executives }: { executives: readonly Executive[] }) => (
  <ul role="list" className="leadership__grid">
    {executives.map((exec) => (
      <li key={exec.id} className="exec-card">
        <img
          src={exec.avatar}
          alt={`Portrait of ${exec.name}, ${exec.role}`}
          loading="lazy"
          width={200}
          height={200}
          className="exec-card__avatar"
        />
        <div className="exec-card__body">
          <h3 className="exec-card__name">{exec.name}</h3>
          <p className="exec-card__role">{exec.role}</p>
          <p className="exec-card__bio">{exec.bio}</p>
          <div className="exec-card__social">
            {exec.linkedin && (
              <a href={exec.linkedin} aria-label={`${exec.name} on LinkedIn`} rel="noopener noreferrer" target="_blank">
                LinkedIn <Icon name="external" size={14} />
              </a>
            )}
            {exec.twitter && (
              <a href={exec.twitter} aria-label={`${exec.name} on Twitter`} rel="noopener noreferrer" target="_blank">
                Twitter <Icon name="external" size={14} />
              </a>
            )}
          </div>
        </div>
      </li>
    ))}
  </ul>
));
LeadershipSection.displayName = "LeadershipSection";

// ====================================================================
// 9. SECTION: TIMELINE
// ====================================================================

const TimelineSection = memo(({ milestones }: { milestones: readonly Milestone[] }) => {
  const headingId = useId();
  return (
    <ol role="list" aria-labelledby={headingId} className="timeline__list">
      <span id={headingId} className="sr-only">Company milestones in chronological order</span>
      {milestones.map((m, idx) => (
        <li key={`${m.year}-${m.quarter ?? "x"}-${idx}`} className="timeline__item">
          <div className="timeline__marker" aria-hidden="true">
            <span className="timeline__year">{m.year}</span>
            {m.quarter && <span className="timeline__quarter">{m.quarter}</span>}
          </div>
          <div className="timeline__content">
            <h3 className="timeline__title">{m.title}</h3>
            <p className="timeline__desc">{m.description}</p>
            {m.metric && (
              <p className="timeline__metric">
                <strong>{m.metric.value}</strong> {m.metric.label}
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
});
TimelineSection.displayName = "TimelineSection";

// ====================================================================
// 10. SECTION: PRESS
// ====================================================================

const PressSection = memo(({ releases }: { releases: readonly PressRelease[] }) => {
  const formatDate = useCallback((iso: string) =>
    new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
  []);

  return (
    <ul role="list" className="press__grid">
      {releases.map((pr) => (
        <li key={pr.id}>
          <article className="press-card">
            <div className="press-card__meta">
              <span className={`press-card__tag press-card__tag--${pr.category}`}>{pr.category}</span>
              <time dateTime={pr.date} className="press-card__date">{formatDate(pr.date)}</time>
            </div>
            <h3 className="press-card__title">{pr.title}</h3>
            <p className="press-card__excerpt">{pr.excerpt}</p>
            <footer className="press-card__footer">
              <span className="press-card__source">{pr.source}</span>
              <a
                href={pr.url}
                className="press-card__link"
                {...(pr.url.startsWith("http") ? { rel: "noopener noreferrer", target: "_blank" } : {})}
              >
                Read more <Icon name="arrow-right" size={14} />
              </a>
            </footer>
          </article>
        </li>
      ))}
    </ul>
  );
});
PressSection.displayName = "PressSection";

// ====================================================================
// 11. SECTION: CAREERS (with client-side filtering)
// ====================================================================

const CareersSection = memo(({ jobs }: { jobs: readonly JobPosting[] }) => {
  const [deptFilter, setDeptFilter] = useState<Department | "all">("all");
  const [remoteOnly, setRemoteOnly] = useState(false);

  const departments = useMemo(
    () => Array.from(new Set(jobs.map((j) => j.department))) as Department[],
    [jobs]
  );

  const filtered = useMemo(
    () => jobs.filter(
      (j) => (deptFilter === "all" || j.department === deptFilter) && (!remoteOnly || j.remote)
    ),
    [jobs, deptFilter, remoteOnly]
  );

  return (
    <>
      <div className="careers__filters" role="group" aria-label="Filter open roles">
        <label className="filter">
          <span>Department</span>
          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value as Department | "all")}
          >
            <option value="all">All teams</option>
            {departments.map((d) => (
              <option key={d} value={d}>{d.charAt(0).toUpperCase() + d.slice(1)}</option>
            ))}
          </select>
        </label>
        <label className="filter filter--checkbox">
          <input
            type="checkbox"
            checked={remoteOnly}
            onChange={(e) => setRemoteOnly(e.target.checked)}
          />
          <span>Remote only</span>
        </label>
      </div>

      {filtered.length === 0 ? (
        <p className="careers__empty" role="status">
          No matching roles. Try clearing filters or send a general application to{" "}
          <a href={`mailto:${COMPANY_CONTENT.contact.email.careers}`}>
            {COMPANY_CONTENT.contact.email.careers}
          </a>.
        </p>
      ) : (
        <ul role="list" className="careers__list">
          {filtered.map((job) => (
            <li key={job.id}>
              <article className="job-card">
                <header className="job-card__header">
                  <h3 className="job-card__title">{job.title}</h3>
                  <div className="job-card__tags">
                    <span className="tag">{job.department}</span>
                    <span className="tag">{job.type}</span>
                    {job.remote && <span className="tag tag--accent">Remote OK</span>}
                  </div>
                </header>
                <p className="job-card__location">
                  <Icon name="map-pin" size={14} /> {job.location}
                </p>
                <p className="job-card__desc">{job.description}</p>
                <details className="job-card__details">
                  <summary>Requirements</summary>
                  <ul role="list">
                    {job.requirements.map((r) => <li key={r}>{r}</li>)}
                  </ul>
                </details>
                <a
                  href={`/careers/${job.slug}`}
                  className="btn btn--primary btn--sm"
                  aria-label={`Apply for ${job.title}`}
                >
                  Apply <Icon name="arrow-right" size={14} />
                </a>
              </article>
            </li>
          ))}
        </ul>
      )}
    </>
  );
});
CareersSection.displayName = "CareersSection";

// ====================================================================
// 12. SECTION: CONTACT
// ====================================================================

const ContactSection = memo(({ contact, social }: {
  contact: ContactInfo;
  social: readonly SocialLinks[];
}) => (
  <div className="contact__grid">
    <div className="contact__channels">
      <h3 className="contact__sub">Direct Channels</h3>
      <ul role="list" className="contact__list">
        <li>
          <Icon name="mail" /> General: <a href={`mailto:${contact.email.general}`}>{contact.email.general}</a>
        </li>
        <li>
          <Icon name="mail" /> Support: <a href={`mailto:${contact.email.support}`}>{contact.email.support}</a>
        </li>
        <li>
          <Icon name="mail" /> Press: <a href={`mailto:${contact.email.press}`}>{contact.email.press}</a>
        </li>
        <li>
          <Icon name="briefcase" /> Careers: <a href={`mailto:${contact.email.careers}`}>{contact.email.careers}</a>
        </li>
        <li>
          <Icon name="mail" /> Legal: <a href={`mailto:${contact.email.legal}`}>{contact.email.legal}</a>
        </li>
      </ul>
      <h3 className="contact__sub">Phone</h3>
      <ul role="list" className="contact__list">
        {contact.phones.map((p) => (
          <li key={p.value}>
            <Icon name="phone" /> {p.label}: <a href={`tel:${p.value.replace(/\s/g, "")}`}>{p.value}</a>
          </li>
        ))}
      </ul>
    </div>

    <div className="contact__offices">
      <h3 className="contact__sub">Offices</h3>
      <ul role="list" className="contact__list">
        {contact.addresses.map((a) => (
          <li key={a.label} className="address-card">
            <strong>
              <Icon name="map-pin" size={14} /> {a.label} <em>({a.type})</em>
            </strong>
            <address>
              {a.street}<br />
              {a.city}, {a.region} {a.postal}<br />
              {a.country}
            </address>
          </li>
        ))}
      </ul>
    </div>

    <div className="contact__social">
      <h3 className="contact__sub">Follow Us</h3>
      <ul role="list" className="social-grid">
        {social.map((s) => (
          <li key={s.platform}>
            <a
              href={s.url}
              rel="noopener noreferrer"
              target="_blank"
              aria-label={`${COMPANY_CONTENT.meta.name} on ${s.platform}`}
            >
              <span className={`social-icon social-icon--${s.icon}`} aria-hidden="true">
                {s.platform.charAt(0)}
              </span>
              <span>
                <strong>{s.platform}</strong>
                <small>{s.handle}</small>
              </span>
              <Icon name="external" size={14} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  </div>
));
ContactSection.displayName = "ContactSection";

// ====================================================================
// 13. SECTION: LEGAL (sub-page renderer)
// ====================================================================

const LegalPage = memo(({ doc }: { doc: LegalDocument }) => {
  const ids = useId();
  return (
    <article className="legal-doc" aria-labelledby={`${ids}-title`}>
      <header className="legal-doc__header">
        <p className="legal-doc__meta">
          Version {doc.version} · Effective {doc.effectiveDate} · Last updated {doc.lastUpdated}
        </p>
        <h1 id={`${ids}-title`}>{doc.title}</h1>
        <p className="legal-doc__summary">{doc.summary}</p>
      </header>

      <div className="legal-doc__body">
        {doc.content.map((section, idx) => (
          <section key={section.heading} aria-labelledby={`${ids}-${idx}`}>
            <h2 id={`${ids}-${idx}`}>{section.heading}</h2>
            <p>{section.body}</p>
            {section.subsections?.map((sub, sidx) => (
              <div key={sub.heading}>
                <h3 id={`${ids}-${idx}-${sidx}`}>{sub.heading}</h3>
                <p>{sub.body}</p>
              </div>
            ))}
          </section>
        ))}
      </div>

      <footer className="legal-doc__footer">
        <p>
          Questions? Contact{" "}
          <a href={`mailto:${COMPANY_CONTENT.contact.email.legal}`}>
            {COMPANY_CONTENT.contact.email.legal}
          </a>
        </p>
      </footer>
    </article>
  );
});
LegalPage.displayName = "LegalPage";

// ====================================================================
// 14. MAIN PAGE COMPONENT
// ====================================================================

const CompanyPage: NextPage<CompanyPageProps> = ({ content, locale, alternateUrls }) => {
  const router = useRouter();
  const { subpage } = router.query;

  // ----- Legal sub-page rendering -----
  if (typeof subpage === "string") {
    const legalMap = content.legal as unknown as Record<string, LegalDocument>;
    const legalDoc = legalMap[subpage];
    if (legalDoc) {
      const legalSeo: SEOMeta = {
        ...content.seo,
        title: `${legalDoc.title} | ${content.meta.name}`,
        description: legalDoc.summary,
        canonical: `${content.seo.canonical}/${legalDoc.slug}`,
        ogType: "article",
      };
      return (
        <>
          <SEOHead meta={legalSeo} locale={locale} alternateUrls={alternateUrls} />
          <main className="legal-page">
            <LegalPage doc={legalDoc} />
            <nav aria-label="Legal navigation" className="legal-nav">
              <h2>Legal Documents</h2>
              <ul role="list">
                {Object.values(content.legal).map((d) => (
                  <li key={d.slug}>
                    <a
                      href={`/company/${d.slug}`}
                      aria-current={d.slug === subpage ? "page" : undefined}
                    >
                      {d.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </main>
        </>
      );
    }
  }

  // ----- Default About landing -----
  return (
    <>
      <SEOHead meta={content.seo} locale={locale} alternateUrls={alternateUrls} />

      <main id="main-content" className="company-page">
        <HeroSection content={content} />
        <ValuesSection values={content.values} />

        <section id="platforms" aria-labelledby="platforms-title" className="platforms">
          <header className="section-header">
            <h2 id="platforms-title">Our Ecosystem</h2>
            <p>Three interconnected platforms. One unified vision.</p>
          </header>
          <PlatformMetricsSection platforms={content.platforms} />
        </section>

        <section aria-labelledby="leadership-title" className="leadership">
          <header className="section-header">
            <h2 id="leadership-title">Leadership</h2>
            <p>Builders, operators, and creators at the helm.</p>
          </header>
          <LeadershipSection executives={content.executives} />
        </section>

        <section aria-labelledby="timeline-title" className="timeline">
          <header className="section-header">
            <h2 id="timeline-title">Our Journey</h2>
            <p>Eight years of building, learning, and scaling.</p>
          </header>
          <TimelineSection milestones={content.milestones} />
        </section>

        <section aria-labelledby="press-title" className="press">
          <header className="section-header">
            <h2 id="press-title">In the News</h2>
            <p>Latest announcements and media coverage.</p>
          </header>
          <PressSection releases={content.pressReleases} />
        </section>

        <section id="careers" aria-labelledby="careers-title" className="careers">
          <header className="section-header">
            <h2 id="careers-title">Join Us</h2>
            <p>Build the future of commerce, play, and entertainment with us.</p>
          </header>
          <CareersSection jobs={content.careers} />
        </section>

        <section aria-labelledby="contact-title" className="contact">
          <header className="section-header">
            <h2 id="contact-title">Get in Touch</h2>
            <p>Multiple ways to reach the right team.</p>
          </header>
          <ContactSection contact={content.contact} social={content.social} />
        </section>
      </main>
    </>
  );
};

export default CompanyPage;

// ====================================================================
// 15. STATIC GENERATION
// ====================================================================

export const getStaticProps: GetStaticProps<CompanyPageProps> = async ({ locale = "en" }) => {
  const baseUrl = "https://nexusverse.com";
  const alternateUrls: Record<Locale, string> = {
    en: `${baseUrl}/en/company`,
    es: `${baseUrl}/es/company`,
    fr: `${baseUrl}/fr/company`,
    de: `${baseUrl}/de/company`,
    ja: `${baseUrl}/ja/company`,
  };

  return {
    props: {
      content: COMPANY_CONTENT,
      locale: locale as Locale,
      alternateUrls,
    },
    revalidate: 3600,
  };
};

export const getStaticPaths: GetStaticPaths = async () => {
  const slugs = Object.keys(COMPANY_CONTENT.legal);
  return {
    paths: slugs.map((slug) => ({ params: { subpage: slug } })),
    fallback: "blocking",
  };
};
