"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { Menu, X, Terminal, ArrowUpRight } from "lucide-react";
import { GITHUB_URL } from "@/lib/journey";
import { useActiveSection } from "@/hooks/useActiveSection";

const NAV_LINKS = [
  { label: "Capabilities", href: "#capabilities", section: "capabilities" },
  { label: "Modules", href: "#modules", section: "modules" },
  { label: "Terminal", href: "#terminal", section: "terminal" },
  { label: "Documentation", href: "/docs", section: null },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === "/";
  const active = useActiveSection();

  const resolveHref = (href: string) => {
    if (href.startsWith("#")) return isHome ? href : `/${href}`;
    return href;
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cx-navbar-shell",
        { opacity: 0, y: -18, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "power3.out", delay: 0.08 }
      );
    }, navRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    gsap.fromTo(
      ".cx-mobile-menu-link, .cx-mobile-menu-cta",
      { opacity: 0, x: -12 },
      { opacity: 1, x: 0, duration: 0.28, stagger: 0.05, ease: "power2.out" }
    );
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <nav
      ref={navRef}
      className={`cx-navbar${scrolled ? " is-scrolled" : ""}${menuOpen ? " is-open" : ""}`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="cx-navbar-shell">
        <div className="cx-navbar-inner">
          <Link href="/" className="cx-brand" aria-label="CyberX home">
            <div className="cx-brand-mark" aria-hidden="true">
              CX
            </div>
            <span>CyberX</span>
          </Link>

          <div className="cx-nav-links" role="menubar">
            {NAV_LINKS.map((link) => {
              const href = resolveHref(link.href);
              const isActive =
                link.href === "/docs"
                  ? pathname.startsWith("/docs")
                  : isHome && link.section === active;
              return (
                <Link
                  key={link.href}
                  href={href}
                  className={`cx-nav-link${isActive ? " is-active" : ""}`}
                  role="menuitem"
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                  <span className="cx-nav-indicator" aria-hidden="true" />
                </Link>
              );
            })}
          </div>

          <div className="cx-navbar-actions">
            <a
              href={GITHUB_URL}
              className="cx-nav-github"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View CyberX on GitHub"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
              GitHub
            </a>
            <Link href={resolveHref("#installation")} className="cx-nav-cta">
              <Terminal size={13} aria-hidden="true" />
              Get Started
            </Link>
          </div>

          <button
            className="cx-mobile-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {menuOpen && (
          <div className="cx-mobile-menu" role="menu">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={resolveHref(link.href)}
                className="cx-mobile-menu-link"
                role="menuitem"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            ))}
            <a
              href={GITHUB_URL}
              className="cx-mobile-menu-link"
              target="_blank"
              rel="noopener noreferrer"
              role="menuitem"
              onClick={() => setMenuOpen(false)}
            >
              GitHub
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <Link
              href={resolveHref("#installation")}
              className="cx-mobile-menu-cta"
              role="menuitem"
              onClick={() => setMenuOpen(false)}
            >
              <Terminal size={15} aria-hidden="true" />
              Get Started
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
