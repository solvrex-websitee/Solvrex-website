"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { C, accent, eyebrow, pageH1 } from "../lib/theme";
import type { BlogBlock, BlogPost } from "../data/blogs";
import { createArticleLinker } from "../lib/articleLinks";
import { Breadcrumbs } from "./ui/Breadcrumbs";
import { Aurora } from "./ui/Aurora";
import { PrimaryLink, ArrowRight } from "./ui/PrimaryLink";

const styles = `
  .sx-blog-detail-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 260px;
    gap: 56px;
    align-items: start;
  }

  .sx-blog-main {
    min-width: 0;
  }

  .sx-blog-takeaways-card {
    background-color: ${C.bgSurface};
    border: 1px solid ${C.border};
    border-top: 2px solid ${C.blue};
    border-radius: 14px;
    padding: 26px 28px;
    margin-bottom: 44px;
  }

  .sx-blog-takeaways-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 16px;
  }

  .sx-blog-takeaways-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: ${C.blueLight};
  }

  .sx-blog-takeaways-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: ${C.blue};
  }

  .sx-blog-takeaways-list {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px 28px;
    margin: 0;
    padding: 0;
  }

  .sx-blog-takeaways-li {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    font-size: 14.5px;
    line-height: 1.55;
    color: ${C.textBody};
  }

  .sx-blog-toc-mobile {
    display: none;
    margin-bottom: 36px;
    background-color: ${C.bgSurface};
    border: 1px solid ${C.border};
    border-radius: 12px;
    padding: 16px 20px;
  }

  .sx-blog-toc-mobile summary {
    cursor: pointer;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.04em;
    color: ${C.text};
    list-style: none;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .sx-blog-toc-mobile summary::-webkit-details-marker {
    display: none;
  }

  .sx-blog-toc-sidebar {
    position: sticky;
    top: 88px;
    max-height: calc(100vh - 112px);
    overflow-y: auto;
    background-color: ${C.bgSurface};
    border: 1px solid ${C.border};
    border-radius: 14px;
    padding: 20px;
  }

  .sx-blog-toc-title {
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: ${C.textSubtle};
    margin-bottom: 14px;
  }

  .sx-blog-toc-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin: 0;
    padding: 0;
  }

  .sx-blog-toc-link {
    display: block;
    padding: 6px 10px;
    border-left: 2px solid transparent;
    border-radius: 0 6px 6px 0;
    font-size: 12.5px;
    line-height: 1.45;
    color: ${C.textMuted};
    text-decoration: none;
    transition: color 0.15s ease, border-color 0.15s ease, background-color 0.15s ease;
  }

  .sx-blog-toc-link:hover {
    color: ${C.text};
    background-color: ${accent.hoverFill};
  }

  .sx-blog-toc-link[data-active="true"] {
    color: ${C.blueLight};
    border-left-color: ${C.blue};
    background-color: ${accent.fill};
    font-weight: 500;
  }

  .sx-blog-section {
    scroll-margin-top: 90px;
    padding-bottom: 36px;
    margin-bottom: 36px;
    border-bottom: 1px solid ${C.border};
  }

  .sx-blog-section:last-of-type {
    border-bottom: none;
    margin-bottom: 16px;
  }

  .sx-blog-h2 {
    font-size: clamp(20px, 2.4vw, 25px);
    font-weight: 600;
    color: ${C.text};
    letter-spacing: -0.02em;
    line-height: 1.3;
    margin-bottom: 18px;
  }

  .sx-blog-h3 {
    font-size: 16.5px;
    font-weight: 600;
    color: ${C.text};
    letter-spacing: -0.01em;
    line-height: 1.4;
    margin-top: 24px;
    margin-bottom: 12px;
  }

  .sx-blog-p {
    font-size: 15.5px;
    color: ${C.textBody};
    line-height: 1.78;
    margin-bottom: 14px;
  }

  .sx-blog-bullets {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 12px 0 18px;
    padding: 0;
  }

  .sx-blog-bullets li {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    font-size: 15px;
    color: ${C.textBody};
    line-height: 1.65;
  }

  .sx-blog-numbered {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin: 14px 0 20px;
    padding: 0;
  }

  .sx-blog-numbered li {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    font-size: 15px;
    color: ${C.textBody};
    line-height: 1.65;
  }

  .sx-blog-step-num {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 24px;
    height: 24px;
    padding: 0 6px;
    border-radius: 6px;
    font-size: 12px;
    font-weight: 600;
    color: ${C.blueLight};
    background: ${accent.fill};
    border: 1px solid ${accent.border};
    flex-shrink: 0;
    margin-top: 2px;
  }

  .sx-blog-quote {
    margin: 14px 0 18px;
    padding: 14px 20px;
    background-color: ${C.bgSurface};
    border-left: 3px solid ${C.blue};
    border-radius: 0 10px 10px 0;
    font-size: 15.5px;
    font-style: italic;
    color: ${C.text};
    line-height: 1.65;
  }

  .sx-blog-dialogue {
    margin: 16px 0 20px;
    padding: 18px 20px;
    background-color: ${C.bgSurface};
    border: 1px solid ${C.border};
    border-radius: 12px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .sx-blog-turn {
    display: flex;
    align-items: flex-start;
    gap: 12px;
  }

  .sx-blog-speaker {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 78px;
    padding: 3px 9px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    flex-shrink: 0;
    margin-top: 2px;
  }

  .sx-blog-speaker[data-speaker="Customer"] {
    color: ${C.textMuted};
    background-color: ${C.bgRaised};
    border: 1px solid ${C.border};
  }

  .sx-blog-speaker[data-speaker="Chatbot"] {
    color: ${C.blueLight};
    background: ${accent.fill};
    border: 1px solid ${accent.border};
  }

  .sx-blog-footer-nav {
    margin-top: 12px;
    padding-top: 32px;
    border-top: 1px solid ${C.border};
    display: flex;
    flex-wrap: wrap;
    gap: 18px 26px;
    align-items: center;
  }

  .sx-blog-text-link {
    font-size: 14px;
    color: ${C.blueLight};
    font-weight: 500;
    text-decoration: none;
  }

  .sx-blog-text-link:hover {
    text-decoration: underline;
    text-underline-offset: 4px;
  }

  .sx-blog-toc-link:focus-visible,
  .sx-blog-text-link:focus-visible,
  .sx-inline-link:focus-visible {
    outline: 2px solid ${C.blueLight};
    outline-offset: 3px;
    border-radius: 4px;
  }

  .sx-inline-link {
    transition: color 0.15s ease, text-decoration-color 0.15s ease;
  }

  .sx-inline-link:hover {
    color: ${C.blue} !important;
    text-decoration-color: currentColor !important;
  }

  @media (max-width: 1023px) {
    .sx-blog-detail-grid {
      grid-template-columns: 1fr;
      gap: 0;
    }
    .sx-blog-toc-sidebar {
      display: none;
    }
    .sx-blog-toc-mobile {
      display: block;
    }
  }

  @media (max-width: 640px) {
    .sx-blog-takeaways-card {
      padding: 20px 18px;
    }
    .sx-blog-takeaways-list {
      grid-template-columns: 1fr;
    }
    .sx-blog-turn {
      flex-direction: column;
      gap: 6px;
    }
  }
`;

function renderBulletText(text: string, linkText: (value: string) => ReactNode) {
  if (!text.startsWith("\"")) {
    const colonIdx = text.indexOf(": ");
    if (colonIdx > 0 && colonIdx < 40) {
      const label = text.slice(0, colonIdx + 1);
      const rest = text.slice(colonIdx + 1);
      return (
        <>
          <strong style={{ fontWeight: 600, color: C.text }}>{label}</strong>
          {linkText(rest)}
        </>
      );
    }
  }
  return linkText(text);
}

function renderBlock(
  block: BlogBlock,
  idx: number,
  sectionId: string,
  linkText: (text: string, sectionKey: string) => ReactNode
) {
  switch (block.type) {
    case "paragraph":
      return (
        <p key={idx} className="sx-blog-p">
          {linkText(block.text, sectionId)}
        </p>
      );
    case "subheading":
      return (
        <h3 key={idx} className="sx-blog-h3">
          {block.text}
        </h3>
      );
    case "bullets":
      return (
        <ul key={idx} className="sx-blog-bullets">
          {block.items.map((item) => (
            <li key={item}>
              <span style={{ color: C.blue, flexShrink: 0, marginTop: "1px", fontSize: "12px" }} aria-hidden="true">
                —
              </span>
              <span>{renderBulletText(item, (value) => linkText(value, sectionId))}</span>
            </li>
          ))}
        </ul>
      );
    case "numbered":
      return (
        <ol key={idx} className="sx-blog-numbered">
          {block.items.map((item, stepIdx) => (
            <li key={item}>
              <span className="sx-blog-step-num" aria-hidden="true">
                {stepIdx + 1}
              </span>
              <span>{linkText(item, sectionId)}</span>
            </li>
          ))}
        </ol>
      );
    case "quote":
      return (
        <blockquote key={idx} className="sx-blog-quote">
          {block.text}
        </blockquote>
      );
    case "dialogue":
      return (
        <div key={idx} className="sx-blog-dialogue" role="region" aria-label="Sample chatbot conversation">
          {block.turns.map((turn, tIdx) => (
            <div key={tIdx} className="sx-blog-turn">
              <span className="sx-blog-speaker" data-speaker={turn.speaker}>
                {turn.speaker}
              </span>
              <p style={{ fontSize: "15px", color: C.textBody, lineHeight: 1.6, margin: 0 }}>
                {turn.message}
              </p>
            </div>
          ))}
        </div>
      );
  }
}

export function BlogDetailPage({ post }: { post: BlogPost }) {
  const [activeId, setActiveId] = useState<string>(post.sections[0]?.id ?? "");
  const { linkText } = createArticleLinker({
    currentPath: `/blogs/${post.slug}`,
    maxPerHref: 3,
    maxPerSection: 1,
  });

  useEffect(() => {
    const ids = post.sections.map((s) => s.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-96px 0px -65% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [post.sections]);

  return (
    <div style={{ backgroundColor: "transparent" }}>
      <style>{styles}</style>

      {/* Hero */}
      <section
        style={{
          padding: "80px 0 56px",
          borderBottom: `1px solid ${C.border}`,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Aurora variant="resources" />
        <div className="sx-container" style={{ position: "relative", zIndex: 1 }}>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Resources", href: "/resources" },
              { label: "Blogs", href: "/blogs" },
              { label: post.title },
            ]}
          />
          <p style={eyebrow}>
            {post.category} · {post.readingTime}
          </p>
          <h1 style={{ ...pageH1, maxWidth: "820px", marginBottom: "20px" }}>{post.title}</h1>
          <p style={{ fontSize: "18px", color: C.textMuted, lineHeight: 1.65, maxWidth: "700px" }}>
            {post.summary}
          </p>
        </div>
      </section>

      {/* Article Body + Sticky Table of Contents */}
      <section style={{ padding: "52px 0 92px" }}>
        <div className="sx-container" style={{ position: "relative", zIndex: 1 }}>
          <div className="sx-blog-detail-grid">
            <article className="sx-blog-main">
              {/* Key Takeaways */}
              <div className="sx-normal-card sx-blog-takeaways-card">
                <div className="sx-blog-takeaways-header">
                  <span className="sx-blog-takeaways-badge">
                    <span className="sx-blog-takeaways-dot" aria-hidden="true" />
                    Key Takeaways
                  </span>
                  <span style={{ fontSize: "11.5px", color: C.textSubtle, fontWeight: 500 }}>
                    {post.sections.length} Sections
                  </span>
                </div>
                <ul className="sx-blog-takeaways-list">
                  {post.keyTakeaways.map((item) => (
                    <li key={item} className="sx-blog-takeaways-li">
                      <span style={{ color: C.blue, flexShrink: 0 }} aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Mobile / Tablet Jump Menu */}
              <details className="sx-blog-toc-mobile">
                <summary>
                  <span>In this article ({post.sections.length} sections)</span>
                  <span style={{ color: C.blueLight, fontSize: "12px" }}>Toggle ↓</span>
                </summary>
                <ul className="sx-blog-toc-list" style={{ marginTop: "12px" }}>
                  {post.sections.map((section) => (
                    <li key={section.id}>
                      <a href={`#${section.id}`} className="sx-blog-toc-link">
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </details>

              {/* Sections */}
              <div>
                {post.sections.map((section) => (
                  <section key={section.id} id={section.id} className="sx-blog-section">
                    <h2 className="sx-blog-h2">{section.heading}</h2>
                    {section.blocks.map((block, idx) => renderBlock(block, idx, section.id, linkText))}
                  </section>
                ))}
              </div>

              {/* Footer Actions */}
              <div className="sx-blog-footer-nav">
                <PrimaryLink href="/book">
                  Book a consultation
                  <ArrowRight />
                </PrimaryLink>
                <Link href="/blogs" className="sx-blog-text-link">
                  ← Back to all blogs
                </Link>
                <Link href="/services/technology-consulting" className="sx-blog-text-link">
                  Technology Consulting →
                </Link>
                <Link href="/resources" className="sx-blog-text-link">
                  Browse Career Resources →
                </Link>
              </div>
            </article>

            {/* Desktop Sticky Table of Contents */}
            <aside className="sx-normal-card sx-blog-toc-sidebar" aria-label="Table of contents">
              <p className="sx-blog-toc-title">In this article</p>
              <nav aria-label="Article sections">
                <ul className="sx-blog-toc-list">
                  {post.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="sx-blog-toc-link"
                        data-active={activeId === section.id ? "true" : "false"}
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
