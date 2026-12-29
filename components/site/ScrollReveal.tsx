"use client";

import { useLayoutEffect } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";

function isReadyToReveal(node: HTMLElement) {
  const rect = node.getBoundingClientRect();
  return rect.top < window.innerHeight * 0.9 || rect.bottom < 0;
}

export function ScrollReveal() {
  const { lang } = useLanguage();

  useLayoutEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const nodes = [
      ...document.querySelectorAll<HTMLElement>("[data-reveal]"),
    ];

    if (reduceMotion) {
      nodes.forEach((node) => node.classList.add("is-revealed"));
      return;
    }

    root.classList.add("reveal-ready");

    function revealNode(node: HTMLElement) {
      node.classList.add("is-revealed");
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting && entry.boundingClientRect.bottom >= 0) {
            return;
          }

          revealNode(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -6% 0px",
      },
    );

    function revealVisible() {
      nodes.forEach((node) => {
        if (node.classList.contains("is-revealed")) {
          return;
        }

        if (isReadyToReveal(node)) {
          revealNode(node);
          observer.unobserve(node);
        }
      });
    }

    let frame = 0;

    function onScroll() {
      if (frame) {
        return;
      }

      frame = window.requestAnimationFrame(() => {
        frame = 0;
        revealVisible();
      });
    }

    const startFrame = window.requestAnimationFrame(() => {
      nodes.forEach((node) => observer.observe(node));
      revealVisible();
    });

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(startFrame);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [lang]);

  useLayoutEffect(() => {
    return () => {
      document.documentElement.classList.remove("reveal-ready");
    };
  }, []);

  return null;
}
