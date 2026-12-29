"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { copy, type Copy, type Lang } from "@/lib/copy";

type LanguageContextValue = {
  lang: Lang;
  t: Copy;
  toggleLang: () => void;
  setLang: (next: Lang) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);
const LANG_EVENT = "mt-lang";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("hashchange", onStoreChange);
  window.addEventListener(LANG_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("hashchange", onStoreChange);
    window.removeEventListener(LANG_EVENT, onStoreChange);
  };
}

function getLangSnapshot(): Lang {
  return window.location.hash === "#it" ? "it" : "en";
}

function getServerLangSnapshot(): Lang {
  return "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(
    subscribe,
    getLangSnapshot,
    getServerLangSnapshot,
  );

  useEffect(() => {
    const dictionary = copy[lang];
    document.documentElement.lang = lang;
    document.title = dictionary.title;

    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", dictionary.description);
    }
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    if (next === getLangSnapshot()) {
      return;
    }

    history.replaceState(
      null,
      "",
      next === "it" ? "#it" : window.location.pathname,
    );
    window.dispatchEvent(new Event(LANG_EVENT));
  }, []);

  const toggleLang = useCallback(() => {
    setLang(getLangSnapshot() === "en" ? "it" : "en");
  }, [setLang]);

  const value = useMemo(
    () => ({
      lang,
      t: copy[lang],
      toggleLang,
      setLang,
    }),
    [lang, toggleLang, setLang],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }

  return context;
}
