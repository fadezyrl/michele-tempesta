"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { SiteLogo } from "@/components/site/SiteLogo";
import { FADEZY_URL, INSTAGRAM_URL } from "@/lib/copy";

export function SiteFooter() {
  const { t } = useLanguage();

  return (
    <footer className="site-footer">
      <div className="site-footer-top" data-reveal>
        <div>
          <SiteLogo variant="footer" />
          <p className="site-footer-role">{t.footer.role}</p>
        </div>
        <nav className="site-footer-links" aria-label={t.footer.navAria}>
          <a href="#work">{t.nav.work}</a>
          <a href="#education">{t.nav.education}</a>
          <a href="#shows">{t.nav.shows}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>
      </div>
      <div className="site-footer-base">
        <span>
          © Michele Tempesta. {t.footer.rights}
        </span>
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
          {t.footer.instagram}
        </a>
        <a href="#hero">{t.footer.backTop}</a>
        <a href={FADEZY_URL} target="_blank" rel="noopener noreferrer">
          {t.footer.poweredBy}
        </a>
      </div>
    </footer>
  );
}
