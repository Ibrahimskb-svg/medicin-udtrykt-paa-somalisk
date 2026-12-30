"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

import {
  applyLanguageToDocument, changeLanguage, isValidLanguage, notifyLanguageChange,
  resolveInitialLanguage, subscribeToLanguageChange,
} from "../lib/language";

// Til selve siderne: sproget kommer fra serveren og følger derefter sprogvælgeren.
export function useLanguageRouting({ initialLanguage }) {
  const [language, setLanguage] = useState(initialLanguage);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const resolvedLanguage = resolveInitialLanguage(initialLanguage, params.get("lang"));
    setLanguage(resolvedLanguage);
    // Sætter altid lang/dir på <html>. Sider med egen sidetitel gør det igen
    // lige efter, hvilket er harmløst.
    applyLanguageToDocument(resolvedLanguage);
    notifyLanguageChange(resolvedLanguage);
    return subscribeToLanguageChange(setLanguage);
  }, [initialLanguage]);

  return { language, updateLanguage: changeLanguage };
}

// Til menu, sidefod og chatboble, som ligger uden for siderne. Sproget læses
// fra adressen allerede på serveren, så de aldrig starter på et andet sprog.
export function useSiteLanguage() {
  const urlLanguage = useSearchParams().get("lang");
  const [language, setLanguage] = useState(isValidLanguage(urlLanguage) ? urlLanguage : "so");

  useEffect(() => {
    setLanguage(resolveInitialLanguage(null, urlLanguage));
    return subscribeToLanguageChange(setLanguage);
  }, [urlLanguage]);

  return language;
}
