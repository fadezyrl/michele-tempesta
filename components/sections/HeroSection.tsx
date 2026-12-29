"use client";

import type { CSSProperties } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SitePhoto } from "@/components/site/SitePhoto";
import { media } from "@/lib/media";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section id="hero">
      <div>
        <h1 data-reveal>{t.hero.title}</h1>
        <p data-reveal style={{ "--reveal-delay": "120ms" } as CSSProperties}>
          {t.hero.body}
        </p>
        <a
          className="btn solid"
          href="#work"
          data-reveal
          style={{ "--reveal-delay": "220ms" } as CSSProperties}
        >
          {t.hero.workCta}
        </a>
        <a
          className="btn"
          href="#education"
          data-reveal
          style={{ "--reveal-delay": "300ms" } as CSSProperties}
        >
          {t.hero.educationCta}
        </a>
      </div>
      <SitePhoto
        src={media.hero}
        alt={t.hero.photo}
        sizes="(max-width: 800px) 100vw, 45vw"
        position="top"
        preload
      />
    </section>
  );
}
