"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Github, Linkedin } from "lucide-react";
import CTAButton from "../cta/CTAButton";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";

const socialLinks = [
  {
    href: "https://www.linkedin.com/in/petar-antic/",
    label: "LinkedIn",
    Icon: Linkedin,
  },
  {
    href: "https://github.com/petar-antic/",
    label: "GitHub",
    Icon: Github,
  },
];

const HERO_SCROLL_HEIGHT = "100vh";

const Hero = () => {
  const t = useTranslations("Hero");
  const scrollSpacerRef = useRef<HTMLDivElement>(null);
  const [heroVisible, setHeroVisible] = useState(true);

  const { scrollYProgress } = useScroll({
    target: scrollSpacerRef,
    offset: ["start start", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -96]);
  const parallaxOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.82]);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    setHeroVisible(progress < 1);
  });

  return (
    <>
      <motion.section
        className={`fixed inset-x-0 top-0 z-0 w-full min-w-0 max-w-full overflow-x-clip bg-background will-change-transform ${heroVisible ? "pointer-events-auto" : "pointer-events-none invisible"}`}
        style={{
          height: HERO_SCROLL_HEIGHT,
          y: parallaxY,
          opacity: heroVisible ? parallaxOpacity : 0,
        }}
      >
        <div className="relative h-full w-full min-w-0 max-w-full">
          <div
            className="absolute inset-0 z-1"
            style={{
              background:
                "radial-gradient(circle, rgba(82,82,82,0.25), rgba(0,0,0,0.5))",
            }}
            aria-hidden
          />
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              className="relative h-full w-full"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.4,
                ease: [0.27, 0, 0.51, 1],
              }}
            >
              <Image
                src="/background-orange.png"
                fill
                unoptimized
                className="object-cover object-center hidden min-[950px]:block"
                alt={t("backgroundAlt")}
                priority
              />
              <Image
                src="/background-orange-sm.png"
                fill
                unoptimized
                className="object-cover object-center block min-[950px]:hidden"
                alt={t("backgroundAlt")}
                priority
              />
            </motion.div>
          </div>
          <div className="relative z-10 grid h-full items-center lg:grid-cols-2">
            <div className="flex flex-col items-start gap-3 lg:translate-y-[100px] lg:pl-24">
              <h1 className="sr-only">
                {t("title")} — {t("subtitle")}
              </h1>
              <motion.p
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.4 + 0.4,
                }}
                className="text-[22px]"
              >
                {t("taglineLine1")}
                <br />
                {t("taglineLine2")}
                <br />
                {t("taglineLine3")}
              </motion.p>
              <CTAButton />
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="absolute bottom-6 right-6 z-20 flex flex-col-reverse items-center gap-4 sm:right-8 md:right-12 lg:right-16 lg:bottom-10"
          >
            <div
              className="h-[100px] w-px bg-foreground"
              aria-hidden
            />
            {socialLinks.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-foreground transition-opacity duration-300 hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/60 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
              >
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </a>
            ))}
          </motion.div>
        </div>
      </motion.section>
      <div
        ref={scrollSpacerRef}
        className="w-full shrink-0"
        style={{ height: HERO_SCROLL_HEIGHT }}
        aria-hidden
      />
    </>
  );
};

export default Hero;
