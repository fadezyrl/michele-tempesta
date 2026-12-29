"use client";

import type { CSSProperties } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SitePhoto } from "@/components/site/SitePhoto";
import { media } from "@/lib/media";

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about">
      <SitePhoto
        src={media.about}
        alt={t.about.photo}
        sizes="(max-width: 800px) 100vw, 33vw"
        position="upper"
        reveal
      />
      <div>
        <h2 data-reveal>{t.about.title}</h2>
        <blockquote
          data-reveal
          style={{ "--reveal-delay": "100ms" } as CSSProperties}
        >
          {t.about.quote}
        </blockquote>
        <p data-reveal style={{ "--reveal-delay": "180ms" } as CSSProperties}>
          {t.about.body}
        </p>
      </div>
    </section>
  );
}
