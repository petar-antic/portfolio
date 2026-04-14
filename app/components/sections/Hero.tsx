"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import CTAButton from "../cta/CTAButton";
import { motion } from "motion/react";
import LogoMarquee from "../logoMarique";

const Hero = () => {
  const t = useTranslations("Hero");

  return (
    <section className="w-full min-w-0 max-w-full min-h-screen bg-[#141414] rounded-b-[70px]">
      <div className="relative h-screen w-full min-w-0 max-w-full rounded-b-[70px]">
        <div
          className="absolute inset-0 z-[1] rounded-b-[70px]"
          style={{
            background:
              "radial-gradient(circle, rgba(82,82,82,0.25), rgba(0,0,0,0.5))",
          }}
          aria-hidden
        />
        <div className="absolute inset-0 overflow-hidden rounded-b-[70px]">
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
              src="/background.png"
              fill
              unoptimized
              className="object-cover object-center hidden lg:block"
              alt={t("backgroundAlt")}
              priority
            />
            <Image
              src="/background-sm.png"
              fill
              unoptimized
              className="object-cover object-center block lg:hidden"
              alt={t("backgroundAlt")}
              priority
            />
          </motion.div>
        </div>
        <div className="relative z-10 grid h-screen items-center lg:grid-cols-2">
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
              className="text-[16px] text-[22px]"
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
      </div>
      <div className="min-h-[195px] w-full min-w-0 max-w-full">
        <LogoMarquee />
      </div>
    </section>
  );
};

export default Hero;
