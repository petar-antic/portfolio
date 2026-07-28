"use client";

import { useTranslations } from "next-intl";
import { ArrowUpRight, Mail } from "lucide-react";
import { InlineWidget } from "react-calendly";
import { CALENDLY_URL, CALENDLY_PAGE_SETTINGS } from "@/data/calendly";

const SOCIAL_LINKS = [
  { key: "linkedin" as const, href: "https://linkedin.com" },
  { key: "github" as const, href: "https://github.com" },
];

const Contact = () => {
  const t = useTranslations("Contact");
  const email = t("email");

  return (
    <section
      id="contact"
      className="relative flex w-full flex-col items-center justify-center px-6 py-32"
    >
      <div className="w-full max-w-[1440px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
              {t("headlineLine1")}
              <br />
              {t("headlineLine2")}
              <br />
              {t("headlineLine3")}
              <br />
              {t("headlineLine4")}
            </h2>
          </div>
          <div className="flex flex-col justify-center">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm text-foreground-muted">{t("emailLabel")}</p>
                <a
                  href={`mailto:${email}`}
                  className="mt-1 inline-flex items-center gap-2 text-lg font-semibold text-foreground transition-colors hover:text-foreground/80"
                >
                  <Mail
                    size={20}
                    strokeWidth={1.75}
                    className="shrink-0 text-accent"
                    aria-hidden
                  />
                  {email}
                </a>
              </div>
              <ul className="flex flex-wrap gap-4">
                {SOCIAL_LINKS.map(({ key, href }) => (
                  <li key={key}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[15px] font-medium text-foreground/80 transition-colors hover:text-foreground"
                    >
                      {t(key)}
                      <ArrowUpRight
                        size={16}
                        strokeWidth={2}
                        className="shrink-0 opacity-70"
                        aria-hidden
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <InlineWidget
          url={CALENDLY_URL}
          pageSettings={CALENDLY_PAGE_SETTINGS}
          styles={{ minWidth: 320, height: 700, marginTop: 64 }}
        />
      </div>
    </section>
  );
};

export default Contact;
