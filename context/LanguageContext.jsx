"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import { translations } from "@/locales";

const STORAGE_KEY = "techno-language";

const LanguageContext = createContext();

/**
 * The persisted language is a client-only external value (localStorage). Reading
 * it through useSyncExternalStore instead of a mount effect avoids
 * setState-in-effect (cascading renders) while staying hydration-safe: the server
 * snapshot is always "en" and the client snapshot reads localStorage, so SSR and
 * the first client render agree, then React reconciles to the stored value.
 */
const listeners = new Set();
let cachedLanguage = null; // client-side cache -> stable getSnapshot identity

function readStoredLanguage() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "ar" || value === "en" ? value : "en";
  } catch {
    return "en";
  }
}

function getLanguageSnapshot() {
  if (cachedLanguage === null) cachedLanguage = readStoredLanguage();
  return cachedLanguage;
}

function getLanguageServerSnapshot() {
  return "en";
}

function subscribeLanguage(listener) {
  listeners.add(listener);
  // Keep other tabs in sync.
  const onStorage = (event) => {
    if (event.key === STORAGE_KEY) {
      cachedLanguage = readStoredLanguage();
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function persistLanguage(next) {
  if (next !== "en" && next !== "ar") return;
  cachedLanguage = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* storage unavailable — keep the in-memory value */
  }
  listeners.forEach((listener) => listener());
}

// Client-mounted flag without setState-in-effect: false on the server, true on
// the client after hydration (preserves the previous `mounted` contract).
const noopSubscribe = () => () => {};

export function LanguageProvider({ children }) {
  const language = useSyncExternalStore(
    subscribeLanguage,
    getLanguageSnapshot,
    getLanguageServerSnapshot
  );
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );

  const setLanguage = useCallback((next) => persistLanguage(next), []);
  const toggleLanguage = useCallback(
    () => persistLanguage(getLanguageSnapshot() === "en" ? "ar" : "en"),
    []
  );

  // Sync <html> lang/dir to the active language. This updates an external system
  // (the DOM) from React state and calls no setState, so it is a valid effect.
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      t: translations[language],
      isArabic: language === "ar",
      dir: language === "ar" ? "rtl" : "ltr",
      mounted,
    }),
    [language, setLanguage, toggleLanguage, mounted]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }

  return context;
}
