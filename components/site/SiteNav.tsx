"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SiteLogo } from "@/components/site/SiteLogo";
import type { Lang } from "@/lib/copy";

export function SiteNav() {
  const { t, lang, toggleLang, setLang } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [navHidden, setNavHidden] = useState(false);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 801px)");

    function onChange() {
      if (media.matches) {
        setMenuOpen(false);
      }
    }

    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      return;
    }

    let lastY = window.scrollY;
    let frame = 0;

    function update() {
      frame = 0;
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;

      if (y <= 8) {
        setNavHidden(false);
        return;
      }

      if (delta > 8) {
        setNavHidden(true);
      } else if (delta < -8) {
        setNavHidden(false);
      }
    }

    function onScroll() {
      if (frame) {
        return;
      }

      frame = window.requestAnimationFrame(update);
    }

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  const links = [
    { href: "#work", label: t.nav.work, index: "01" },
    { href: "#education", label: t.nav.education, index: "02" },
    { href: "#shows", label: t.nav.shows, index: "03" },
    { href: "#contact", label: t.nav.contact, index: "04" },
  ];

  const languages: Lang[] = ["en", "it"];

  return (
    <>
      <nav
        className={`site-nav${menuOpen ? " is-open" : ""}${
          navHidden && !menuOpen ? " is-hidden" : ""
        }`}
      >
        <SiteLogo onClick={closeMenu} />
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
        <button
          type="button"
          className="nav-lang"
          aria-label={t.nav.langAria}
          onClick={toggleLang}
        >
          {t.nav.langButton}
        </button>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? t.nav.menuClose : t.nav.menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </nav>
      <button
        type="button"
        className={`nav-scrim${menuOpen ? " is-open" : ""}`}
        aria-label={t.nav.menuClose}
        tabIndex={menuOpen ? 0 : -1}
        hidden={!menuOpen}
        onClick={closeMenu}
      />
      <div
        id="mobile-menu"
        className={`nav-panel${menuOpen ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={t.nav.menuLabel}
        hidden={!menuOpen}
      >
        <p className="nav-panel-kicker">{t.nav.menuLabel}</p>
        <div className="nav-panel-links">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              <span>{link.index}</span>
              {link.label}
            </a>
          ))}
        </div>
        <div
          className="nav-panel-lang"
          role="group"
          aria-label={t.nav.langGroup}
        >
          {languages.map((code) => (
            <button
              key={code}
              type="button"
              aria-pressed={lang === code}
              onClick={() => setLang(code)}
            >
              {code === "en" ? t.nav.langEn : t.nav.langIt}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
