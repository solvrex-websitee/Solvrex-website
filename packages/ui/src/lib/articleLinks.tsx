import type { ReactNode } from "react";
import Link from "next/link";
import { C } from "./theme";

interface LinkRule {
  pattern: string;
  href: string | null; // null = skip linking this phrase (e.g., "WhatsApp Business")
}

// Ordered longest/most-specific first; pass-through phrases (href: null) prevent
// partial matches inside proper nouns or idiomatic phrases.
const LINK_RULES: LinkRule[] = [
  // Pass-through phrases (never link)
  { pattern: "contact and business information", href: null },
  { pattern: "business information", href: null },
  { pattern: "contact information", href: null },
  { pattern: "WhatsApp Business", href: null },
  { pattern: "business hours", href: null },
  { pattern: "business days", href: null },
  { pattern: "customer interviews", href: null },
  { pattern: "Warm contact", href: null },

  // Career Services & Careers
  { pattern: "career services", href: "/services/career-services" },
  { pattern: "career guidance", href: "/services/career-services" },
  { pattern: "application support", href: "/services/career-services" },
  { pattern: "careers", href: "/careers" },
  { pattern: "career", href: "/careers" },

  // Business Enablement
  { pattern: "business process improvement", href: "/services/business-enablement" },
  { pattern: "website development", href: "/services/business-enablement" },
  { pattern: "digital enablement", href: "/services/business-enablement" },
  { pattern: "operational efficiency", href: "/services/business-enablement" },
  { pattern: "digital platforms", href: "/services/business-enablement" },
  { pattern: "websites", href: "/services/business-enablement" },
  { pattern: "website", href: "/services/business-enablement" },

  // Technology Consulting
  { pattern: "technology consulting", href: "/services/technology-consulting" },
  { pattern: "software development", href: "/services/technology-consulting" },
  { pattern: "technologies", href: "/services/technology-consulting" },
  { pattern: "technology", href: "/services/technology-consulting" },
  { pattern: "automation", href: "/services/technology-consulting" },
  { pattern: "automate", href: "/services/technology-consulting" },

  // Booking & Consultation
  { pattern: "book a consultation", href: "/book" },
  { pattern: "schedule meetings", href: "/book" },
  { pattern: "consultation", href: "/book" },

  // Contact & Pricing
  { pattern: "contact customer support", href: "/contact" },
  { pattern: "contact the sales team", href: "/contact" },
  { pattern: "contact", href: "/contact" },
  { pattern: "pricing", href: "/pricing" },

  // Resource Guides
  { pattern: "interview preparation", href: "/resources/interview-preparation-checklist" },
  { pattern: "behavioral interview", href: "/resources/interview-preparation-checklist" },
  { pattern: "technical interview", href: "/resources/interview-preparation-checklist" },
  { pattern: "linkedin profile", href: "/resources/linkedin-optimization-guide" },
  { pattern: "linkedin", href: "/resources/linkedin-optimization-guide" },
  { pattern: "referral outreach", href: "/resources/referral-outreach-guide" },
  { pattern: "referrals", href: "/resources/referral-outreach-guide" },
  { pattern: "referral", href: "/resources/referral-outreach-guide" },
  { pattern: "resume review", href: "/resources/resume-tailoring-guide" },
  { pattern: "resumes", href: "/resources/resume-tailoring-guide" },
  { pattern: "resume", href: "/resources/resume-tailoring-guide" },
  { pattern: "job search", href: "/resources/job-search-planning-framework" },

  // General Services, Blogs, About, Homepage
  { pattern: "products and services", href: "/services" },
  { pattern: "services", href: "/services" },
  { pattern: "about us", href: "/about" },
  { pattern: "blogs", href: "/blogs" },
  { pattern: "businesses", href: "/" },
  { pattern: "business", href: "/" },
];

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const PATTERN_TO_HREF = new Map<string, string | null>(
  LINK_RULES.map((rule) => [rule.pattern.toLowerCase(), rule.href])
);

const COMBINED_REGEX = new RegExp(
  `\\b(${LINK_RULES.map((rule) => escapeRegex(rule.pattern)).join("|")})\\b`,
  "gi"
);

export const inlineArticleLinkStyle = {
  color: C.blueLight,
  fontWeight: 500,
  textDecoration: "underline",
  textDecorationColor: "color-mix(in srgb, var(--sx-blue-light) 45%, transparent)",
  textUnderlineOffset: "3px",
  textDecorationThickness: "1.5px",
} as const;

export function createArticleLinker({
  currentPath,
  maxPerHref = 2,
  maxPerSection = 1,
  linkClassName = "sx-inline-link",
}: {
  currentPath: string;
  maxPerHref?: number;
  maxPerSection?: number;
  linkClassName?: string;
}) {
  const articleCounts = new Map<string, number>();
  let activeSectionKey = "";
  let sectionCounts = new Map<string, number>();

  function ensureSection(sectionKey: string) {
    if (sectionKey !== activeSectionKey) {
      activeSectionKey = sectionKey;
      sectionCounts = new Map<string, number>();
    }
  }

  function linkText(text: string, sectionKey: string): ReactNode {
    ensureSection(sectionKey);

    const nodes: ReactNode[] = [];
    let lastIndex = 0;
    let matchIndex = 0;
    COMBINED_REGEX.lastIndex = 0;

    let match: RegExpExecArray | null;
    while ((match = COMBINED_REGEX.exec(text)) !== null) {
      const matchedText = match[0];
      const href = PATTERN_TO_HREF.get(matchedText.toLowerCase()) ?? null;
      const start = match.index;

      if (start > lastIndex) {
        nodes.push(text.slice(lastIndex, start));
      }

      const usedInArticle = href ? (articleCounts.get(href) ?? 0) : 0;
      const usedInSection = href ? (sectionCounts.get(href) ?? 0) : 0;
      const canLink =
        href !== null &&
        href !== currentPath &&
        usedInArticle < maxPerHref &&
        usedInSection < maxPerSection;

      if (canLink) {
        articleCounts.set(href, usedInArticle + 1);
        sectionCounts.set(href, usedInSection + 1);
        nodes.push(
          <Link
            key={`link-${sectionKey}-${matchIndex}`}
            href={href}
            className={linkClassName}
            style={inlineArticleLinkStyle}
          >
            {matchedText}
          </Link>
        );
      } else {
        nodes.push(matchedText);
      }

      lastIndex = start + matchedText.length;
      matchIndex += 1;
    }

    if (lastIndex === 0) return text;
    if (lastIndex < text.length) {
      nodes.push(text.slice(lastIndex));
    }
    return nodes;
  }

  return { linkText };
}
