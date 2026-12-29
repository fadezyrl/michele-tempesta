"use client";

import type { CSSProperties } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { EducationVideo } from "@/components/site/EducationVideo";
import { SitePhoto } from "@/components/site/SitePhoto";
import { media } from "@/lib/media";

type EducationSectionProps = {
  onEnquire: () => void;
};

export function EducationSection({ onEnquire }: EducationSectionProps) {
  const { t } = useLanguage();

  return (
    <section id="education" className="graph">
      <h2 data-reveal>{t.education.title}</h2>
      <div className="edu-media">
        <SitePhoto
          src={media.education.handsOn}
          alt={t.education.photos.handsOn}
          sizes="(max-width: 800px) 100vw, 50vw"
          position="upper"
          reveal
        />
        <SitePhoto
          src={media.education.certificates}
          alt={t.education.photos.certificates}
          sizes="(max-width: 800px) 100vw, 50vw"
          position="low"
          reveal
          revealDelay={100}
        />
        <EducationVideo
          src={media.education.video}
          label={t.education.photos.video}
          playLabel={t.education.photos.playVideo}
          pauseLabel={t.education.photos.pauseVideo}
        />
      </div>
      <div className="rows">
        {t.education.rows.map((row, index) => (
          <div
            className="row"
            key={row.title}
            data-reveal
            style={{ "--reveal-delay": `${index * 80}ms` } as CSSProperties}
          >
            <h3>{row.title}</h3>
            <p>{row.body}</p>
          </div>
        ))}
      </div>
      <a
        className="btn solid"
        href="#contact"
        onClick={onEnquire}
        data-reveal
      >
        {t.education.enquire}
      </a>
    </section>
  );
}
