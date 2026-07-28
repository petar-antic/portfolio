"use client";

import { motion, useMotionValue, useTransform, animate } from "motion/react";
import { useState, useMemo } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { PopupModal } from "react-calendly";
import { CALENDLY_URL, CALENDLY_PAGE_SETTINGS } from "@/data/calendly";

const ease = [0.77, 0, 0.18, 1] as const;
const duration = 0.36;

const Letter = ({
  letter,
  index,
  isHovered,
  phraseLength,
}: {
  letter: string;
  index: number;
  isHovered: boolean;
  phraseLength: number;
}) => (
  <motion.span
    style={{ whiteSpace: "pre" }}
    className="text-[18px] font-medium text-foreground inline-block"
    initial={{ opacity: 0, x: 8 }}
    animate={isHovered ? { opacity: 1, x: 0 } : { opacity: 0, x: 8 }}
    transition={{
      duration: 0.6,
      delay: isHovered ? index * 0.06 : (phraseLength - index) * 0.03,
      ease,
    }}
  >
    {letter}
  </motion.span>
);

const CTAButton = () => {
  const t = useTranslations("CTA");
  const letters = useMemo(() => t("letsTalk").split(""), [t]);
  const [isHovered, setIsHovered] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const hovered = useMotionValue(0);

  const content1Opacity = useTransform(hovered, [0, 1], [1, 0]);
  const content1X = useTransform(hovered, [0, 1], ["0%", "-100%"]);
  const content2Opacity = useTransform(hovered, [0, 1], [0, 1]);
  const content2X = useTransform(hovered, [0, 1], ["100%", "0%"]);

  const handleEnter = () => {
    setIsHovered(true);
    animate(hovered, 1, { duration, ease });
  };

  const handleLeave = () => {
    setIsHovered(false);
    animate(hovered, 0, { duration, ease });
  };

  return (
    <>
      <motion.button
        type="button"
        aria-label={t("discoveryLabel")}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 + 0.6 + 0.4 }}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        onClick={() => setIsModalOpen(true)}
        className="relative h-[48px] w-full max-w-[220px] cursor-pointer overflow-hidden rounded-full border-none bg-black/45"
      >
        <motion.div
          className="absolute inset-0 flex items-center justify-center text-[18px] font-medium text-foreground"
          style={{ opacity: content1Opacity, x: content1X }}
        >
          {t("startProject")}
        </motion.div>

        <motion.div
          className="absolute inset-0 bg-black flex items-center justify-center"
          style={{ opacity: content2Opacity, x: content2X }}
        >
          <div className="border-2 border-foreground h-[40px] w-[40px] rounded-full overflow-hidden shrink-0">
            <Image
              src="/avatar.png"
              alt=""
              width={40}
              height={40}
              className="object-cover w-full h-full"
            />
          </div>
          <div className="mr-1.5 -ml-1 bg-foreground text-background h-[40px] w-[40px] rounded-full flex items-center justify-center text-[14px] font-medium border-2 border-background">
            {t("you")}
          </div>
          <span className="flex ml-1">
            {letters.map((letter, i) => (
              <Letter
                key={i}
                letter={letter}
                index={i}
                isHovered={isHovered}
                phraseLength={letters.length}
              />
            ))}
          </span>
        </motion.div>
      </motion.button>

      {typeof document !== "undefined" && (
        <PopupModal
          url={CALENDLY_URL}
          pageSettings={CALENDLY_PAGE_SETTINGS}
          LoadingSpinner={() => null}
          rootElement={document.body}
          open={isModalOpen}
          onModalClose={() => setIsModalOpen(false)}
        />
      )}
    </>
  );
};

export default CTAButton;
