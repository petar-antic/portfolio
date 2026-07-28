"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ChevronDown } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("LanguageSwitcher");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const close = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onEsc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);

    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", onEsc);
    };
  }, [open]);

  const menuId = "language-switcher-menu";

  return (
    <div ref={ref} className="relative inline-flex">
      <button
        type="button"
        id="language-switcher-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={t("selectLanguage")}
        onClick={() => setOpen((v) => !v)}
        className="group/lang flex cursor-pointer items-center gap-1 text-[16px] font-medium uppercase tracking-wide transition-colors duration-500 hover:text-foreground/70"
      >
        <span className="relative inline-block tabular-nums text-foreground after:absolute after:bottom-0 after:left-0 after:block after:h-px after:w-0 after:bg-foreground after:content-[''] after:transition-[width] after:duration-500 group-hover/lang:after:w-full">
          {locale.toUpperCase()}
        </span>
        <ChevronDown
          size={16}
          strokeWidth={1.75}
          aria-hidden
          className={`shrink-0 transition-transform duration-200 text-foreground-muted ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          id={menuId}
          role="listbox"
          aria-labelledby="language-switcher-trigger"
          className="absolute left-0 top-[calc(100%+8px)] z-[60] flex w-full min-w-max flex-col gap-1.5"
        >
          {routing.locales.map((loc) => (
            <button
              key={loc}
              type="button"
              role="option"
              aria-selected={locale === loc}
              aria-label={t(loc === "en" ? "switchToEn" : "switchToSr")}
              onClick={() => {
                router.replace(pathname, { locale: loc });
                setOpen(false);
              }}
              className={`cursor-pointer text-left text-[16px] font-medium uppercase tracking-wide transition-colors duration-500 ${
                locale === loc ? "text-foreground" : "text-foreground-muted hover:text-foreground"
              }`}
            >
              {loc.toUpperCase()}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
