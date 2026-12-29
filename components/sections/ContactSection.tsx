"use client";

import { useRef, useState, type CSSProperties } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { INSTAGRAM_URL } from "@/lib/copy";

type ContactSectionProps = {
  pathIndex: number;
  onSelectPath: (index: number) => void;
};

export function ContactSection({
  pathIndex,
  onSelectPath,
}: ContactSectionProps) {
  const { lang, t } = useLanguage();
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const messageKey = `${lang}:${pathIndex}`;
  const generatedMessage = `${t.contact.prefix}${t.contact.paths[pathIndex]}.\n`;
  const [draft, setDraft] = useState({ key: messageKey, value: generatedMessage });
  const [statusState, setStatusState] = useState({ key: messageKey, text: "" });

  const message = draft.key === messageKey ? draft.value : generatedMessage;
  const status = statusState.key === messageKey ? statusState.text : "";

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message);
      setStatusState({ key: messageKey, text: t.contact.copied });
    } catch {
      messageRef.current?.select();
      setStatusState({ key: messageKey, text: t.contact.copyFallback });
    }
  }

  return (
    <section id="contact" className="dark">
      <h2 data-reveal>{t.contact.title}</h2>
      <div className="paths">
        {t.contact.paths.map((path, index) => (
          <button
            type="button"
            key={path}
            aria-pressed={pathIndex === index}
            onClick={() => onSelectPath(index)}
            data-reveal
            style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}
          >
            {path}
          </button>
        ))}
      </div>
      <textarea
        ref={messageRef}
        aria-label={t.contact.messageAria}
        value={message}
        data-reveal
        onChange={(event) =>
          setDraft({ key: messageKey, value: event.target.value })
        }
      />
      <button
        type="button"
        className="btn solid"
        onClick={copyMessage}
        data-reveal
      >
        {t.contact.copy}
      </button>
      <a
        className="btn"
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        data-reveal
        style={{ "--reveal-delay": "80ms" } as CSSProperties}
      >
        {t.contact.instagram}
      </a>
      <p role="status">{status}</p>
    </section>
  );
}
