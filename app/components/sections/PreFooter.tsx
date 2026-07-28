"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { motion } from "motion/react";

const MARQUEE_COPIES = 8;

const PlusMark = ({ className }: { className?: string }) => (
  <span
    className={`pointer-events-none absolute select-none text-xl font-light leading-none text-foreground/70 md:text-2xl ${className ?? ""}`}
    aria-hidden
  >
    +
  </span>
);

const PreFooter = () => {
  const t = useTranslations("PreFooter");
  const headline = t("headline");

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      aria-labelledby="pre-footer-heading"
      className="relative z-10 w-full min-h-[min(92vh,720px)] overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <Image
          src="/footer-bg.jpg"
          alt={t("backgroundAlt")}
          fill
          className="object-cover object-center"
          sizes="100vw"
          quality={85}
        />
      </div>
      <motion.div
        className="absolute inset-0 z-[1] bg-linear-to-b from-black/70 via-black/55 to-black/75"
        aria-hidden
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      />
      <div className="absolute inset-0 z-[1] bg-black/30" aria-hidden />

      <motion.div
        className="relative z-[2] flex min-h-[min(92vh,720px)] flex-col items-center justify-center px-6 py-20 md:py-28"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="relative mx-auto flex w-full max-w-[1100px] flex-col items-center">
          <div className="relative mx-auto w-full max-w-[620px] px-8 py-12 sm:max-w-[680px] md:max-w-[780px] md:px-10 md:py-14">
            <PlusMark className="left-0 top-0" />
            <PlusMark className="bottom-0 left-0" />
            <PlusMark className="right-0 top-0" />
            <PlusMark className="right-0 bottom-0" />

            <h2 id="pre-footer-heading" className="sr-only">
              {headline}
            </h2>

            <div className="relative overflow-hidden py-3 md:py-4" aria-hidden>
              <motion.div
                className="flex w-max items-center"
                animate={{ x: ["0%", "-50%"] }}
                transition={{
                  x: {
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 120,
                    ease: "linear",
                  },
                }}
              >
                {Array.from({ length: MARQUEE_COPIES * 2 }, (_, index) => (
                  <span
                    key={index}
                    className="shrink-0 pr-10 text-[clamp(2rem,6vw,4.75rem)] font-bold leading-[0.95] tracking-[-0.03em] text-foreground whitespace-nowrap md:pr-16"
                  >
                    {headline}
                  </span>
                ))}
              </motion.div>
            </div>

            <motion.div
              className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-[42%]"
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: 0.15,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              <div className="relative h-[160px] w-[112px] overflow-hidden rounded-xl shadow-[0_20px_50px_rgb(0_0_0/0.45)] md:h-[216px] md:w-[152px] md:rounded-2xl">
                <Image
                  src="/background-orange-sm.png"
                  alt={t("portraitAlt")}
                  fill
                  unoptimized
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 104px, 140px"
                  quality={85}
                />
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link
              href="#contact"
              onClick={scrollToContact}
              className="relative mt-2 inline-flex items-center text-[15px] font-medium tracking-wide text-foreground transition-opacity hover:opacity-80 md:mt-4 md:text-base"
            >
              <span
                className="absolute -right-3 -top-2.5 h-3 w-3 border-r border-t border-foreground/90"
                aria-hidden
              />
              <span className="border-b border-foreground/90 pb-0.5">
                {t("contactNow")}
              </span>
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default PreFooter;
