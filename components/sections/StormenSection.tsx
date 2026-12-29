"use client";

import type { CSSProperties } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SitePhoto } from "@/components/site/SitePhoto";
import { media } from "@/lib/media";

export function StormenSection() {
  const { t } = useLanguage();

  return (
    <section id="stormen">
      <h2 data-reveal>Stormen Barber</h2>
      <p data-reveal style={{ "--reveal-delay": "100ms" } as CSSProperties}>
        {t.stormen.body}
      </p>
      <SitePhoto
        src={media.stormen}
        alt={t.stormen.photo}
        sizes="(max-width: 800px) 90vw, 90vw"
        position="mid"
        reveal
        revealDelay={160}
      />
    </section>
  );
}
