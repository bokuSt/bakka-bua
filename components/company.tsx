// company.tsx

export type CompanySection = {
  id: string;
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  content: string;
  updatedAt: string;
};

export const companySections: CompanySection[] = [
  {
    id: "about-company",
    slug: "about",
    title: "About Us",
    seoTitle:
      "About Our Company | E-commerce, Gaming & Entertainment Platform",
    seoDescription:
      "Learn about our mission to transform digital experiences through e-commerce, HTML5 gaming, and entertainment solutions.",
    seoKeywords: [
      "about company",
      "multiplatform digital company",
      "ecommerce platform",
      "html5 gaming platform",
      "entertainment platform"
    ],
    content: `
      We are a next-generation digital ecosystem combining e-commerce, 
      interactive HTML5 gaming, and premium entertainment under one roof.
      
      Our mission is to create a seamless digital universe where users can 
      shop, play, and experience entertainment without barriers.
      
      By integrating multiple industries into one scalable infrastructure, 
      we aim to redefine user engagement and online monetization.
    `,
    updatedAt: "2026-06-30"
  },

  {
    id: "careers",
    slug: "careers",
    title: "Careers",
    seoTitle: "Careers | Join Our Digital Innovation Team",
    seoDescription:
      "Explore exciting career opportunities in software development, gaming, e-commerce, and entertainment innovation.",
    seoKeywords: [
      "tech jobs",
      "software development careers",
      "gaming jobs",
      "ecommerce careers",
      "remote jobs"
    ],
    content: `
      We build for the future and hire people who think ahead.
      
      Join a high-performance team shaping the future of commerce, gaming, 
      and entertainment. We value creativity, technical excellence, and bold execution.
      
      Opportunities include Engineering, UI/UX, Game Development, Marketing, 
      Product Management, and Customer Experience.
    `,
    updatedAt: "2026-06-30"
  },

  {
    id: "press-kit",
    slug: "press-kit",
    title: "Press Kit",
    seoTitle: "Press Kit | Media Resources & Brand Assets",
    seoDescription:
      "Access official logos, brand guidelines, media resources, and company press materials.",
    seoKeywords: [
      "company press kit",
      "brand assets",
      "media resources",
      "company logos"
    ],
    content: `
      Our press kit includes logos, executive bios, brand guidelines, 
      screenshots, and media assets for journalists, partners, and affiliates.
      
      For media inquiries, collaborations, or interviews, contact our communications team.
    `,
    updatedAt: "2026-06-30"
  },

  {
    id: "investor-relations",
    slug: "investors",
    title: "Investor Relations",
    seoTitle: "Investor Relations | Company Growth & Market Strategy",
    seoDescription:
      "Discover our business model, revenue streams, market opportunities, and long-term growth strategy.",
    seoKeywords: [
      "investor relations",
      "business growth",
      "company revenue",
      "investment opportunities"
    ],
    content: `
      Our multi-revenue ecosystem is powered by e-commerce transactions, 
      gaming monetization, digital advertising, subscriptions, and premium entertainment.
      
      We focus on scalable market penetration, retention-driven engagement, 
      and diversified monetization strategies.
    `,
    updatedAt: "2026-06-30"
  },

  {
    id: "terms-of-service",
    slug: "terms",
    title: "Terms of Service",
    seoTitle: "Terms of Service | User Agreement",
    seoDescription:
      "Read the terms and conditions governing the use of our platform, services, and products.",
    seoKeywords: [
      "terms of service",
      "user agreement",
      "platform rules"
    ],
    content: `
      By accessing our platform, users agree to comply with our operational guidelines,
      intellectual property rights, and acceptable use policies.
      
      Violations may result in account suspension or permanent termination.
    `,
    updatedAt: "2026-06-30"
  },

  {
    id: "privacy-policy",
    slug: "privacy",
    title: "Privacy Policy",
    seoTitle: "Privacy Policy | Data Protection & User Privacy",
    seoDescription:
      "Understand how we collect, use, store, and protect your personal information.",
    seoKeywords: [
      "privacy policy",
      "data protection",
      "user privacy",
      "GDPR compliance"
    ],
    content: `
      We prioritize user privacy and data security.
      
      Information collected is used to improve service delivery, personalize experiences,
      and optimize platform performance.
      
      We do not sell personal data and adhere to global privacy compliance standards.
    `,
    updatedAt: "2026-06-30"
  }
];

// Utility functions

export const getCompanySectionBySlug = (slug: string) => {
  return companySections.find((section) => section.slug === slug);
};

export const getAllCompanySlugs = () => {
  return companySections.map((section) => section.slug);
};