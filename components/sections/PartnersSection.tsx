"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { media } from "@/lib/media";

export function PartnersSection() {
  const { t } = useLanguage();

  return (
    <section id="partners">
      <h2 data-reveal>{t.partners.title}</h2>
      <div className="marks">
        <Image
          src={media.partners.gammaPlus}
          alt={t.partners.logos.gammaPlus}
          width={150}
          height={150}
          className="mark-logo"
          data-reveal
        />
        <Image
          src={media.partners.mezzalama}
          alt={t.partners.logos.mezzalama}
          width={150}
          height={150}
          className="mark-logo"
          data-reveal
          style={{ "--reveal-delay": "120ms" } as CSSProperties}
        />
      </div>
    </section>
  );
}
