"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { company, navLinks } from "@/lib/company";

const SCROLL_THRESHOLD = 80;

/**
 * Single header system.
 * Visibility of desktop vs hamburger is CSS-only (@media min-width: 900px).
 * React only tracks scrollY > 80 → isScrolled.
 */
export function Header() {
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > SCROLL_THRESHOLD);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (isScrolled) setMenuOpen(false);
  }, [isScrolled]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node;
      if (menuRef.current && !menuRef.current.contains(target)) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
    };
  }, [menuOpen]);

  return (
    <header className={isScrolled ? "site-header is-scrolled" : "site-header"}>
      <div className="site-header__inner container-site">
        <Link
          href="/"
          className="site-header__brand"
          aria-label={`${company.name} home`}
        >
          {company.name}
        </Link>

        {/* Always in DOM. Shown only at ≥900px when .is-scrolled via CSS. */}
        <div className="site-header__desktop">
          <nav className="site-header__nav" aria-label="Primary">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={
                  pathname === link.href
                    ? "site-header__link is-active"
                    : "site-header__link"
                }
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link href="/contact" className="site-header__cta">
            Request a Quote
          </Link>
        </div>

        {/* Hamburger + dropdown. Hidden at ≥900px when .is-scrolled via CSS. */}
        <div className="site-header__toggle" ref={menuRef}>
          <button
            type="button"
            className="site-header__hamburger"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            hidden={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <span className="sr-only">Open menu</span>
            <span className="site-header__hamburger-lines" aria-hidden>
              <span />
              <span />
              <span />
            </span>
          </button>

          <div
            id="site-menu"
            role="menu"
            aria-label="Site navigation"
            hidden={!menuOpen}
            className={menuOpen ? "site-menu is-open" : "site-menu"}
          >
            <button
              type="button"
              className="site-menu-close"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              <span className="sr-only">Close menu</span>
              <span className="site-menu-close-icon" aria-hidden>
                <span />
                <span />
              </span>
            </button>

            <nav className="site-menu-nav" aria-label="Menu">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  role="menuitem"
                  className={
                    pathname === link.href
                      ? "site-menu-link is-active"
                      : "site-menu-link"
                  }
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <Link
              href="/contact"
              className="site-menu-cta"
              onClick={() => setMenuOpen(false)}
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
