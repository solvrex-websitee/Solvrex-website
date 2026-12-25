"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { C } from "../lib/theme";
import { siteConfig } from "../lib/site";
import { SERVICES } from "../data/services";
import { PRICING_TIERS } from "../lib/pricing";
import { RESOURCES } from "../data/resources";
import { BLOGS } from "../data/blogs";
import { LEVELS } from "../data/roles";
import { ThemeToggle } from "./ui/ThemeToggle";

interface MegaItem {
  label: string;
  href?: string;
}
interface MegaColumn {
  title: string;
  href: string;
  description?: string;
  items?: MegaItem[];
}
interface MegaFeaturedSection {
  title: string;
  href: string;
  description?: string;
  items: MegaItem[];
  ctaLabel: string;
}
interface MegaMenu {
  key: string;
  label: string;
  basePath: string;
  columns: MegaColumn[];
  featuredSection?: MegaFeaturedSection;
  footerCta: { label: string; href: string };
  footerNote?: string;
}

// All four mega-menus derive from the existing data sources (no duplicate copy).
const MENUS: MegaMenu[] = [
  {
    key: "services",
    label: "Services",
    basePath: "/services",
    columns: SERVICES.map((s) => ({
      title: s.title,
      href: `/services/${s.slug}`,
      description: s.navDescription,
      items: s.megaLinks.map((l) => ({ label: l, href: `/services/${s.slug}` })),
    })),
    footerNote: "All services are delivered independently — no vendor affiliations.",
    footerCta: { label: "View all services", href: "/services" },
  },
  {
    key: "pricing",
    label: "Pricing",
    basePath: "/pricing",
    columns: PRICING_TIERS.map((t) => ({
      title: t.name,
      href: "/pricing",
      description: t.blurb,
      items: t.features.map((f) => ({ label: f })),
    })),
    footerCta: { label: "View full pricing", href: "/pricing" },
  },
  {
    key: "resources",
    label: "Resources",
    basePath: "/resources",
    columns: RESOURCES.map((a) => ({
      title: a.title,
      href: `/resources/${a.slug}`,
      description: a.summary,
    })),
    featuredSection: {
      title: "Blogs",
      href: "/blogs",
      description: "Articles on AI chatbots, technology consulting, and customer experience.",
      items: BLOGS.map((b) => ({
        label: b.title,
        href: `/blogs/${b.slug}`,
      })),
      ctaLabel: "View all blogs",
    },
    footerCta: { label: "Browse all resources", href: "/resources" },
  },
  {
    key: "careers",
    label: "Careers",
    basePath: "/careers",
    columns: LEVELS.map((l) => ({
      title: l.name,
      href: `/careers/${l.slug}`,
      description: l.description,
    })),
    footerCta: { label: "View all roles", href: "/careers" },
  },
];

const SIMPLE_LINKS = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// Items in the slide-out drawer (tablet + mobile).
const DRAWER_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Resources", href: "/resources" },
  { label: "Careers", href: "/careers" },
  { label: "Blogs", href: "/blogs" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [rubber, setRubber] = useState({ x: 0, y: 0, w: 0, h: 0, visible: false, instant: true, dir: "right" as "right" | "left" });
  const desktopNavRef = useRef<HTMLElement>(null);
  const positioned = useRef(false);

  const moveRubber = (el: HTMLElement | null) => {
    const nav = desktopNavRef.current;
    if (!nav || !el) return;
    const navBox = nav.getBoundingClientRect();
    const box = el.getBoundingClientRect();
    const x = box.left - navBox.left;
    const y = box.top - navBox.top;
    const isFirst = !positioned.current;
    positioned.current = true;
    setRubber((prev) => ({
      x,
      y,
      w: box.width,
      h: box.height,
      visible: true,
      instant: isFirst,
      dir: x >= prev.x ? "right" : "left",
    }));
  };

  const hideRubber = () => setRubber((prev) => (prev.visible ? { ...prev, visible: false } : prev));

  useEffect(() => {
    if (!rubber.instant) return;
    const id = requestAnimationFrame(() => setRubber((prev) => (prev.instant ? { ...prev, instant: false } : prev)));
    return () => cancelAnimationFrame(id);
  }, [rubber.instant]);

  useEffect(() => {
    const onResize = () => hideRubber();
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the drawer is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  // Close everything on navigation.
  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
    hideRubber();
  }, [pathname]);

  const activeMenu = MENUS.find((m) => m.key === openMenu);

  return (
    <header
      className={scrolled ? "sx-navblur" : undefined}
      style={{
        position: "sticky",
        top: 0,
        zIndex: 200,
        backgroundColor: C.bg,
        borderBottom: `1px solid ${C.border}`,
        overflow: "visible",
      }}
      onMouseLeave={() => { setOpenMenu(null); hideRubber(); }}
    >
      {/* Main bar */}
      <div className="sx-container" style={{ height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link
          href="/"
          aria-label={siteConfig.name}
          className="sx-nav-link"
          style={{ display: "inline-flex", alignItems: "center", gap: "9px" }}
          onClick={() => { setOpenMenu(null); setMobileOpen(false); }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="sx-logo"
            src="/mark.png"
            alt=""
            width={29}
            height={24}
            style={{ height: "24px", width: "auto", display: "block" }}
          />
          <span style={{ fontSize: "15px", fontWeight: 600, color: C.text, letterSpacing: "-0.01em" }}>
            {siteConfig.name}
          </span>
        </Link>

        {/* Desktop nav (>= 1024px) */}
        <nav
          className="sx-desktop-nav"
          ref={desktopNavRef}
          onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) hideRubber(); }}
        >
          <span
            aria-hidden="true"
            className={`sx-nav-rubber${rubber.visible ? " visible" : ""}${rubber.instant ? " instant" : ""}`}
            data-dir={rubber.dir}
            style={{ transform: `translate3d(${rubber.x}px, ${rubber.y}px, 0)`, width: `${rubber.w}px`, height: `${rubber.h}px` }}
          />
          {MENUS.map((menu) => {
            const isOpen = openMenu === menu.key;
            const isActive =
              pathname.startsWith(menu.basePath) ||
              (menu.key === "resources" && pathname.startsWith("/blogs"));
            return (
              <Link
                key={menu.key}
                href={menu.basePath}
                className="sx-nav-link"
                data-active={isOpen || isActive ? "" : undefined}
                style={{
                  display: "inline-flex", alignItems: "center", gap: "5px",
                  padding: "6px 12px",
                  borderRadius: "6px",
                  fontSize: "14px", fontWeight: 400,
                }}
                onMouseEnter={(e) => { setOpenMenu(menu.key); moveRubber(e.currentTarget); }}
                onFocus={(e) => moveRubber(e.currentTarget)}
                onClick={() => setOpenMenu(null)}
              >
                {menu.label}
                <svg width="11" height="11" viewBox="0 0 12 12" fill="none" style={{ transform: isOpen ? "rotate(180deg)" : "none" }}>
                  <path d="M2 4.5L6 8L10 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            );
          })}

          {SIMPLE_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="sx-nav-link"
              data-active={pathname.startsWith(link.href) ? "" : undefined}
              style={{
                padding: "6px 12px", fontSize: "14px", fontWeight: 400,
                borderRadius: "6px",
              }}
              onMouseEnter={(e) => { setOpenMenu(null); moveRubber(e.currentTarget); }}
              onFocus={(e) => moveRubber(e.currentTarget)}
            >
              {link.label}
            </Link>
          ))}

          <span
            style={{ marginLeft: "6px", display: "inline-flex", alignItems: "center" }}
            onMouseEnter={hideRubber}
            onFocus={hideRubber}
          >
            <ThemeToggle />
          </span>
        </nav>

        {/* Tablet + mobile cluster (< 1024px): Book + hamburger */}
        <div className="sx-mobile-nav">
          <ThemeToggle />
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation"
            aria-expanded={mobileOpen}
            style={{ background: "none", border: "none", padding: "8px", display: "flex", flexDirection: "column", gap: "5px", cursor: "pointer" }}
          >
            <span style={{ display: "block", width: "20px", height: "1.5px", backgroundColor: C.textMuted, borderRadius: "1px" }} />
            <span style={{ display: "block", width: "20px", height: "1.5px", backgroundColor: C.textMuted, borderRadius: "1px" }} />
            <span style={{ display: "block", width: "20px", height: "1.5px", backgroundColor: C.textMuted, borderRadius: "1px" }} />
          </button>
        </div>
      </div>

      {/* ── Mega menu panel (desktop) ── */}
      {activeMenu && (
        <div
          className="sx-mega"
          style={{
            position: "absolute", top: "64px", left: 0, right: 0,
            backgroundColor: C.bgSurface, borderTop: `2px solid ${C.blue}`,
            borderBottom: `1px solid ${C.border}`, boxShadow: "0 20px 60px rgba(0,0,0,0.7)",
          }}
        >
          <div
            className="sx-container"
            style={{
              padding: activeMenu.featuredSection ? "32px 48px 36px" : "40px 48px 44px",
            }}
          >
            <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(activeMenu.columns.length, 3)}, 1fr)`, gap: "40px" }}>
              {activeMenu.columns.map((col) => (
                <div key={col.title}>
                  <Link href={col.href} className="sx-nav-link" style={{ display: "block", marginBottom: "8px" }} onClick={() => setOpenMenu(null)}>
                    <span style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.04em", color: C.text }}>{col.title}</span>
                  </Link>
                  {col.description && (
                    <p style={{ fontSize: "12px", color: C.textSubtle, marginBottom: col.items?.length ? "16px" : 0, lineHeight: 1.5 }}>{col.description}</p>
                  )}
                  {col.items && col.items.length > 0 && (
                    <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: "14px" }}>
                      {col.items.map((item) =>
                        item.href ? (
                          <Link
                            key={item.label}
                            href={item.href}
                            className="sx-nav-link"
                            onClick={() => setOpenMenu(null)}
                            style={{ display: "block", fontSize: "13.5px", color: C.textMuted, padding: "6px 0", lineHeight: 1.4, transition: "color 0.12s" }}
                            onMouseEnter={(e) => { e.currentTarget.style.color = C.text; }}
                            onMouseLeave={(e) => { e.currentTarget.style.color = C.textMuted; }}
                          >
                            {item.label}
                          </Link>
                        ) : (
                          <p key={item.label} style={{ fontSize: "13.5px", color: C.textMuted, padding: "6px 0", lineHeight: 1.4 }}>{item.label}</p>
                        )
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {activeMenu.featuredSection && (
              <div
                style={{
                  marginTop: "28px",
                  paddingTop: "22px",
                  borderTop: `1px solid ${C.border}`,
                  display: "grid",
                  gridTemplateColumns: "minmax(220px, 1fr) 2fr",
                  gap: "40px",
                  alignItems: "start",
                }}
              >
                <div>
                  <Link
                    href={activeMenu.featuredSection.href}
                    className="sx-nav-link"
                    onClick={() => setOpenMenu(null)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      marginBottom: "8px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "13px",
                        fontWeight: 600,
                        letterSpacing: "0.04em",
                        color: C.text,
                      }}
                    >
                      {activeMenu.featuredSection.title}
                    </span>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ color: C.blueLight }}>
                      <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                  {activeMenu.featuredSection.description && (
                    <p style={{ fontSize: "12px", color: C.textSubtle, lineHeight: 1.5 }}>
                      {activeMenu.featuredSection.description}
                    </p>
                  )}
                </div>

                <div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", marginBottom: "8px" }}>
                    <span style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: C.textSubtle }}>
                      Latest in Blogs
                    </span>
                    <Link
                      href={activeMenu.featuredSection.href}
                      className="sx-nav-link"
                      onClick={() => setOpenMenu(null)}
                      style={{ display: "inline-flex", alignItems: "center", gap: "5px", fontSize: "12.5px", color: C.blueLight, fontWeight: 500 }}
                    >
                      {activeMenu.featuredSection.ctaLabel}
                      <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Link>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "2px", alignItems: "flex-start" }}>
                    {activeMenu.featuredSection.items.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href ?? activeMenu.featuredSection!.href}
                        className="sx-nav-link"
                        onClick={() => setOpenMenu(null)}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "8px",
                          fontSize: "13.5px",
                          color: C.textMuted,
                          padding: "6px 0",
                          lineHeight: 1.4,
                          transition: "color 0.12s",
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.color = C.text; }}
                        onMouseLeave={(e) => { e.currentTarget.style.color = C.textMuted; }}
                      >
                        <span style={{ color: C.blueLight }} aria-hidden="true">→</span>
                        <span>{item.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div style={{ marginTop: "28px", paddingTop: "22px", borderTop: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
              <p style={{ fontSize: "12px", color: C.textSubtle }}>{activeMenu.footerNote ?? ""}</p>
              <Link href={activeMenu.footerCta.href} className="sx-nav-link" onClick={() => setOpenMenu(null)} style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "13px", color: C.blueLight, fontWeight: 500, whiteSpace: "nowrap" }}>
                {activeMenu.footerCta.label}
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ── Slide-out drawer (tablet + mobile) ── */}
      <div className="sx-drawer-wrap">
        <div
          className={`sx-drawer-overlay${mobileOpen ? " open" : ""}`}
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
        <aside className={`sx-drawer${mobileOpen ? " open" : ""}`} role="dialog" aria-modal="true" aria-label="Navigation">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "64px", padding: "0 20px", borderBottom: `1px solid ${C.border}` }}>
            <span style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: C.textSubtle }}>Menu</span>
            <button
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation"
              style={{ background: "none", border: "none", color: C.textMuted, cursor: "pointer", padding: "6px", display: "inline-flex" }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
            </button>
          </div>
          <nav style={{ padding: "8px 0", flex: 1 }}>
            {DRAWER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="sx-nav-link"
                onClick={() => setMobileOpen(false)}
                style={{
                  display: "block", padding: "15px 20px", fontSize: "16px",
                  color: pathname.startsWith(link.href) ? C.text : C.textMuted,
                  borderBottom: `1px solid ${C.border}`,
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </aside>
      </div>
    </header>
  );
}
