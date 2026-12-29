"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { SitePhoto } from "@/components/site/SitePhoto";
import { media } from "@/lib/media";

const showSizes = [
  "(max-width: 800px) 78vw, 760px",
  "(max-width: 800px) 60vw, 380px",
  "(max-width: 800px) 78vw, 760px",
] as const;
const showPositions = ["low", "mid", "upper"] as const;

export function ShowsSection() {
  const { t } = useLanguage();

  return (
    <section id="shows" className="dark">
      <div className="t">
        <h2 data-reveal>{t.shows.title}</h2>
      </div>
      <div className="strip" tabIndex={0}>
        {t.shows.photos.map((photo, index) => (
          <SitePhoto
            key={photo}
            src={media.shows[index]}
            alt={photo}
            sizes={showSizes[index]}
            position={showPositions[index]}
            reveal
            revealDelay={index * 90}
          />
        ))}
      </div>
    </section>
  );
}
