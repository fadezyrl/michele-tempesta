"use client";

import { useRef, useState } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SitePhoto } from "@/components/site/SitePhoto";
import { media } from "@/lib/media";

const galleryClasses = ["g1", "g2", "g3", "g4"] as const;
const gallerySizes = [
  "(max-width: 800px) 100vw, 42vw",
  "(max-width: 800px) 100vw, 58vw",
  "(max-width: 800px) 50vw, 25vw",
  "(max-width: 800px) 50vw, 33vw",
] as const;
const galleryPositions = ["top", "upper", "upper", "top"] as const;

export function WorkSection() {
  const { t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  function openPhoto(index: number) {
    setActiveIndex(index);
    dialogRef.current?.showModal();
  }

  return (
    <section id="work" className="dark">
      <h2 data-reveal>{t.work.title}</h2>
      <div className="gal">
        {t.work.photos.map((photo, index) => (
          <SitePhoto
            key={galleryClasses[index]}
            as="button"
            className={galleryClasses[index]}
            src={media.work[index]}
            alt={photo}
            sizes={gallerySizes[index]}
            position={galleryPositions[index]}
            onClick={() => openPhoto(index)}
            reveal
            revealDelay={index * 90}
          />
        ))}
      </div>
      <dialog ref={dialogRef}>
        <form method="dialog">
          <button type="submit">{t.dialog.close}</button>
        </form>
        <SitePhoto
          src={media.work[activeIndex]}
          alt={t.work.photos[activeIndex]}
          className="big"
          sizes="92vw"
          fit="contain"
        />
      </dialog>
    </section>
  );
}
