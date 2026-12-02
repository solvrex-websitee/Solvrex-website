import Link from "next/link";
import { C, eyebrow, pageH1 } from "../lib/theme";
import { BLOGS } from "../data/blogs";
import { Breadcrumbs } from "./ui/Breadcrumbs";
import { Aurora } from "./ui/Aurora";
import { ContactCallout } from "./ui/ContactCallout";
import BlogCard from "./BlogCard";

const styles = `
  .sx-blogs-header-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    flex-wrap: wrap;
    margin-bottom: 32px;
  }

  .sx-blogs-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 440px), 1fr));
    gap: 32px;
  }

  .sx-blog-crosslink {
    font-size: 13.5px;
    font-weight: 500;
    color: ${C.blueLight};
    display: inline-flex;
    align-items: center;
    gap: 6px;
    text-decoration: none;
    transition: opacity 0.15s ease;
  }

  .sx-blog-crosslink:hover {
    text-decoration: underline;
    text-underline-offset: 4px;
  }

  .sx-blog-crosslink:focus-visible {
    outline: 2px solid ${C.blueLight};
    outline-offset: 4px;
    border-radius: 4px;
  }
`;

export function BlogsIndex() {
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
              { label: "Blogs" },
            ]}
          />
          <p style={eyebrow}>Blogs</p>
          <h1 style={{ ...pageH1, maxWidth: "680px", marginBottom: "18px" }}>
            Insights on technology, AI, and customer experience.
          </h1>
          <p style={{ fontSize: "16px", color: C.textMuted, lineHeight: 1.7, maxWidth: "620px" }}>
            In-depth articles from Solvrex exploring practical technology adoption, digital
            enablement, and modern customer operations.
          </p>
        </div>
      </section>

      {/* Blog Articles */}
      <section style={{ padding: "56px 0 92px" }}>
        <div className="sx-container" style={{ position: "relative", zIndex: 1 }}>
          <div className="sx-blogs-header-row">
            <p
              style={{
                fontSize: "12px",
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: C.textSubtle,
              }}
            >
              {BLOGS.length} {BLOGS.length === 1 ? "Published Blog" : "Published Blogs"}
            </p>
            <Link href="/resources" className="sx-blog-crosslink">
              Explore Career Resources <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="sx-blogs-grid">
            {BLOGS.map((post, index) => (
              <BlogCard
                key={post.slug}
                title={post.title}
                category={post.category}
                excerpt={post.summary}
                href={`/blogs/${post.slug}`}
                imageSrc={post.imageSrc}
                imageAlt={post.imageAlt}
                readTime={post.readingTime}
                sections={post.sections.length}
                priority={index === 0}
              />
            ))}
          </div>
        </div>
      </section>

      <ContactCallout borderTop />
    </div>
  );
}
