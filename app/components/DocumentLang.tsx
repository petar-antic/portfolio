"use client";

import { useEffect } from "react";
import { useLocale } from "next-intl";

/** Syncs <html lang> with active locale (root layout uses a default lang). */
export default function DocumentLang() {
  const locale = useLocale();

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return null;
}
