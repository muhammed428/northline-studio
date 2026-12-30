"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/data/site";
import Logo from "@/components/site/Logo";

const MENU_EASE = [0.22, 1, 0.36, 1] as const;

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    // Close the mobile menu if the viewport grows into desktop layout.
    const query = window.matchMedia("(min-width: 992px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${menuOpen ? "is-menu-open" : ""}`}>
      <div className="container">
        <nav className="nav-shell" aria-label="Primary navigation">
          <Logo tone="light" />

          <ul className="nav-links" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`nav-link ${isActive(link.href) ? "is-active" : ""}`}
                  aria-current={isActive(link.href) ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <Link href="/contact" className="btn-nl btn-nl-lime btn-nl-sm nav-cta">
              <span className="magnetic-inner">
                Start a project <ArrowUpRight size={16} strokeWidth={2.4} aria-hidden="true" />
              </span>
            </Link>
            <button
              type="button"
              className="nav-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: MENU_EASE }}
          >
            <div className="container mobile-menu-inner">
              <p className="mobile-menu-label">Menu</p>
              <ul className="mobile-menu-links" role="list">
                {[{ label: "Home", href: "/" }, ...NAV_LINKS].map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 + index * 0.055, duration: 0.45, ease: MENU_EASE }}
                  >
                    <Link
                      href={link.href}
                      className={`mobile-menu-link ${isActive(link.href) ? "is-active" : ""}`}
                      onClick={closeMenu}
                    >
                      <span className="mobile-menu-num">0{index + 1}</span>
                      <span>{link.label}</span>
                      <ArrowUpRight size={26} strokeWidth={1.8} aria-hidden="true" />
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                className="mobile-menu-foot"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.4 }}
              >
                <div>
                  <p className="mobile-menu-small">Have a project in mind?</p>
                  <a href={`mailto:${SITE.email}`} className="mobile-menu-email">
                    {SITE.email}
                  </a>
                </div>
                <Link href="/contact" className="btn-nl btn-nl-lime btn-nl-block" onClick={closeMenu}>
                  <span className="magnetic-inner">
                    Start a project <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </Link>
                <p className="mobile-menu-avail">
                  <span className="pulse-dot" aria-hidden="true" /> {SITE.availability}
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
