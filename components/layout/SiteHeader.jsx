"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PRIMARY_NAV } from "@/lib/nav";
import { SOLUTIONS } from "@/lib/solutions";
import styles from "./SiteHeader.module.css";

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3.5 9h17M3.5 15h17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M12 3c2.2 2.4 3.3 5.5 3.3 9s-1.1 6.6-3.3 9c-2.2-2.4-3.3-5.5-3.3-9S9.8 5.4 12 3Z" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function ChevronIcon({ open }) {
  return (
    <svg
      viewBox="0 0 20 20"
      width="12"
      height="12"
      fill="none"
      aria-hidden="true"
      className={`${styles.chevron} ${open ? styles.chevronOpen : ""}`}
    >
      <path d="M5 7.5 10 12.5 15 7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/**
 * SiteHeader — one config-driven header (replaces the 7 legacy header
 * components in future phases). Dark-primary, token-driven, RTL-safe.
 *
 * a11y: semantic <header>/<nav>, aria-current on active links, an accessible
 * mobile drawer with focus trap + Esc + focus restore, and a labelled language
 * switch. Closes on navigation click (no set-state-in-effect pattern).
 */
export default function SiteHeader() {
  const { t, language, setLanguage, isArabic } = useLanguage();
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  const toggleRef = useRef(null);
  const drawerRef = useRef(null);
  const headerRef = useRef(null);
  const lastScrollRef = useRef(0);

  const solutionLinks = useMemo(
    () =>
      SOLUTIONS.map((solution) => ({
        id: solution.id,
        href: solution.href,
        label: t.header.solutionItems[solution.id],
      })),
    [t]
  );

  const isActive = useCallback(
    (href) => {
      if (href === "/") return pathname === "/";
      return pathname === href || pathname.startsWith(`${href}/`);
    },
    [pathname]
  );

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    setMobileSolutionsOpen(false);
  }, []);

  const changeLanguage = useCallback(
    (lang) => {
      setLanguage(lang);
    },
    [setLanguage]
  );

  // Drawer: body scroll lock + focus trap + Esc + focus restore. No synchronous
  // setState in the effect body (only inside event handlers), so it stays clean.
  useEffect(() => {
    if (!menuOpen) return;

    const previouslyFocused = document.activeElement;
    const drawer = drawerRef.current;
    document.body.style.overflow = "hidden";

    const getFocusable = () =>
      drawer
        ? Array.from(
            drawer.querySelectorAll(
              'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
            )
          )
        : [];

    // Move focus into the drawer.
    const focusables = getFocusable();
    if (focusables[0]) focusables[0].focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenu();
        return;
      }
      if (event.key !== "Tab") return;

      const items = getFocusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [menuOpen, closeMenu]);

  // Hide-on-scroll: header slides up when scrolling down, reveals on scroll up
  // or near the top. It never hides while the drawer is open (no listener then)
  // or while keyboard focus is inside the header. rAF-throttled + passive so the
  // scroll path stays cheap; a small delta filter kills jitter. Reduced motion is
  // honored globally (globals.css neutralizes the transition).
  useEffect(() => {
    // While the drawer is open we skip the hide logic entirely; the render below
    // forces the bar visible via `headerHidden` (no setState in the effect body).
    if (menuOpen) return undefined;

    const REVEAL_AT = 80; // always show within this distance of the top
    const DELTA = 8; // ignore sub-pixel/jitter scrolls below this
    lastScrollRef.current = window.scrollY;
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const last = lastScrollRef.current;

      if (y <= REVEAL_AT) {
        setHidden(false);
        lastScrollRef.current = y;
        return;
      }

      // Keep the header while focus lives inside it (keyboard users).
      const header = headerRef.current;
      if (header && header.contains(document.activeElement)) {
        lastScrollRef.current = y;
        return;
      }

      const diff = y - last;
      if (Math.abs(diff) < DELTA) return; // keep last as the anchor
      setHidden(diff > 0);
      lastScrollRef.current = y;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  // Derived so the effect never needs a synchronous setState: the bar is only
  // hidden when scrolled away AND the drawer is closed.
  const headerHidden = hidden && !menuOpen;

  return (
    <>
      <header
        ref={headerRef}
        className={`${styles.header} ${headerHidden ? styles.headerHidden : ""}`}
        data-theme="dark"
        onFocus={() => setHidden(false)}
      >
        <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label={t.header.logoAlt} onClick={closeMenu}>
          <Image
            src="/images/MMainLogo.png"
            alt={t.header.logoAlt}
            width={181}
            height={40}
            priority
            sizes="181px"
            className={styles.logo}
          />
        </Link>

        {/* Desktop navigation */}
        <nav className={styles.desktopNav} aria-label={t.header.navAriaLabel}>
          <ul className={styles.navList}>
            {PRIMARY_NAV.map((item) => {
              const active = isActive(item.href);

              if (item.hasSolutionsMenu) {
                return (
                  <li key={item.key} className={styles.hasDropdown}>
                    <Link
                      href={item.href}
                      className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`}
                      aria-current={active ? "page" : undefined}
                    >
                      {t.header.links[item.key]}
                      <ChevronIcon />
                    </Link>
                    <div className={styles.dropdown} role="menu">
                      {solutionLinks.map((solution) => (
                        <Link
                          key={solution.id}
                          href={solution.href}
                          className={styles.dropdownItem}
                          role="menuitem"
                          data-solution={solution.id}
                        >
                          <span className={styles.dropdownDot} aria-hidden="true" />
                          {solution.label}
                        </Link>
                      ))}
                    </div>
                  </li>
                );
              }

              return (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`}
                    aria-current={active ? "page" : undefined}
                  >
                    {t.header.links[item.key]}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.actions}>
          <div className={styles.langSwitch} aria-label={t.header.languageSwitcherAriaLabel}>
            <span className={styles.langIcon} aria-hidden="true">
              <GlobeIcon />
            </span>
            <button
              type="button"
              className={`${styles.langBtn} ${language === "en" ? styles.langBtnActive : ""}`}
              onClick={() => changeLanguage("en")}
              aria-pressed={language === "en"}
            >
              EN
            </button>
            <span className={styles.langDivider} aria-hidden="true">
              /
            </span>
            <button
              type="button"
              className={`${styles.langBtn} ${language === "ar" ? styles.langBtnActive : ""}`}
              onClick={() => changeLanguage("ar")}
              aria-pressed={language === "ar"}
            >
              AR
            </button>
          </div>

          <button
            type="button"
            ref={toggleRef}
            className={`${styles.burger} ${menuOpen ? styles.burgerOpen : ""}`}
            aria-label={menuOpen ? t.header.closeMenu : t.header.openMenu}
            aria-expanded={menuOpen}
            aria-controls="site-mobile-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </div>
      </header>

      {/* Mobile menu — full-screen overlay. Rendered as a SIBLING of <header> so
          the header's hide-on-scroll transform never becomes the containing block
          for these fixed elements. */}
      <div
        className={`${styles.scrim} ${menuOpen ? styles.scrimShow : ""}`}
        onClick={closeMenu}
        aria-hidden="true"
      />
      <div
        id="site-mobile-menu"
        ref={drawerRef}
        className={`${styles.drawer} ${menuOpen ? styles.drawerOpen : ""}`}
        dir={isArabic ? "rtl" : "ltr"}
        aria-label={t.header.mobileNavAriaLabel}
        inert={!menuOpen}
      >
        <div className={styles.drawerHead}>
          <Link
            href="/"
            className={styles.drawerBrand}
            aria-label={t.header.logoAlt}
            onClick={closeMenu}
          >
            <Image
              src="/images/MMainLogo.png"
              alt={t.header.logoAlt}
              width={181}
              height={40}
              sizes="181px"
              className={styles.logo}
            />
          </Link>
          <button
            type="button"
            className={styles.drawerClose}
            aria-label={t.header.closeMenu}
            onClick={closeMenu}
          >
            <CloseIcon />
          </button>
        </div>

        <nav className={styles.drawerNav} aria-label={t.header.mobileNavAriaLabel}>
          {PRIMARY_NAV.map((item) => {
            const active = isActive(item.href);

            if (item.hasSolutionsMenu) {
              return (
                <div key={item.key} className={styles.drawerGroup}>
                  <div className={styles.drawerGroupRow}>
                    <Link
                      href={item.href}
                      className={`${styles.drawerLink} ${active ? styles.drawerLinkActive : ""}`}
                      onClick={closeMenu}
                      aria-current={active ? "page" : undefined}
                    >
                      {t.header.links[item.key]}
                    </Link>
                    <button
                      type="button"
                      className={styles.drawerExpand}
                      aria-expanded={mobileSolutionsOpen}
                      aria-controls="drawer-solutions"
                      aria-label={t.header.links.solutions}
                      onClick={() => setMobileSolutionsOpen((prev) => !prev)}
                    >
                      <ChevronIcon open={mobileSolutionsOpen} />
                    </button>
                  </div>
                  <div
                    id="drawer-solutions"
                    className={`${styles.drawerSub} ${mobileSolutionsOpen ? styles.drawerSubOpen : ""}`}
                  >
                    {/* Single wrapper so the grid 0fr→1fr collapse animates and
                        actually hides items when closed (multiple direct children
                        would spill into implicit auto rows and stay visible). */}
                    <div className={styles.drawerSubInner}>
                      {solutionLinks.map((solution) => (
                        <Link
                          key={solution.id}
                          href={solution.href}
                          className={styles.drawerSubLink}
                          onClick={closeMenu}
                          data-solution={solution.id}
                        >
                          <span className={styles.dropdownDot} aria-hidden="true" />
                          {solution.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.key}
                href={item.href}
                className={`${styles.drawerLink} ${active ? styles.drawerLinkActive : ""}`}
                onClick={closeMenu}
                aria-current={active ? "page" : undefined}
              >
                {t.header.links[item.key]}
              </Link>
            );
          })}
        </nav>

        <div className={styles.drawerLang} role="group" aria-label={t.header.mobileLanguageSwitcherAriaLabel}>
          <button
            type="button"
            className={`${styles.drawerLangBtn} ${language === "en" ? styles.drawerLangActive : ""}`}
            onClick={() => changeLanguage("en")}
            aria-pressed={language === "en"}
          >
            {t.header.languages.english}
          </button>
          <button
            type="button"
            className={`${styles.drawerLangBtn} ${language === "ar" ? styles.drawerLangActive : ""}`}
            onClick={() => changeLanguage("ar")}
            aria-pressed={language === "ar"}
          >
            {t.header.languages.arabic}
          </button>
        </div>
      </div>
    </>
  );
}
