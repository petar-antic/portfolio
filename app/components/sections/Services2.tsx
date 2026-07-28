"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useEffect, useRef, useState } from "react";
import { Plus, Minus, ArrowRight } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { services } from "@/data/services";

/** Jedan globalni skrol 0→1: prvo svi karakteri 1. naslova, pa 2., pa 3. */
function litCountForAccordionTitle(
  itemIndex: number,
  scrollProgress: number,
  lengths: readonly number[],
): number {
  const total = lengths.reduce((a, b) => a + b, 0);
  if (total === 0) return 0;
  const p = Math.min(1, Math.max(0, scrollProgress));
  const filledGlobal =
    p >= 1
      ? total
      : Math.min(total, Math.max(0, Math.ceil(p * total - 1e-9)));

  let start = 0;
  for (let i = 0; i < itemIndex; i++) {
    start += lengths[i] ?? 0;
  }
  const n = lengths[itemIndex] ?? 0;
  return Math.max(0, Math.min(n, filledGlobal - start));
}

function AccordionTitleScrollFill({
  text,
  litCount,
}: {
  text: string;
  litCount: number;
}) {
  const chars = Array.from(text);
  const lit = Math.max(0, Math.min(chars.length, litCount));

  return (
    <span
      className="min-w-0 pr-1 text-left text-lg font-medium leading-snug tracking-tight text-foreground sm:text-xl md:text-2xl md:leading-snug"
      aria-hidden
    >
      {chars.map((ch, i) => (
        <span
          key={i}
          className={`transition-colors duration-75 ease-out ${
            i < lit ? "text-foreground" : "text-foreground-subtle"
          }`}
        >
          {ch === " " ? "\u00a0" : ch}
        </span>
      ))}
    </span>
  );
}

type AccordionItem = {
  id: string;
  title: string;
  description: string;
  images: { src: string; alt: string }[];
};

const ACCORDION_ITEMS: AccordionItem[] = services.map((s, index) => ({
  id: `service-${index}-${s.title.replace(/\s+/g, "-").toLowerCase().slice(0, 32)}`,
  title: s.title,
  description: s.description,
  images: s.images,
}));

const ACCORDION_TITLE_CHAR_LENGTHS: readonly number[] = ACCORDION_ITEMS.map(
  (item) => Array.from(item.title).length,
);

const steps = [
  { step: "01", title: "Strategy & Planning" },
  { step: "02", title: "Design & Development" },
  { step: "03", title: "Launch & Growth" },
  { step: "04", title: "Ongoing Support" },
] as const;

const Services2 = () => {
  const [openId, setOpenId] = useState<string>(ACCORDION_ITEMS[0].id);
  const [titleFillProgress, setTitleFillProgress] = useState(0);
  const accordionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: accordionRef,
    /* 0: vrh akordeona na dnu ekrana; 1: dno akordeona na vrhu ekrana */
    offset: ["start end", "end start"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setTitleFillProgress(v);
  });

  useEffect(() => {
    setTitleFillProgress(scrollYProgress.get());
  }, [scrollYProgress]);

  return (
    <section id="services" className="w-full bg-black px-6 py-24 text-foreground md:py-32">
      <div className="mx-auto w-full max-w-[1440px]">
        {/* —— Services —— */}
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-8 lg:sticky lg:top-28 lg:self-start">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-foreground-muted">
              [OUR SERVICES]
            </p>
            <div className="relative aspect-square w-full max-w-[420px] overflow-hidden rounded-sm bg-neutral-900">
              <Image
                src="/avatar.png"
                alt="Portrait"
                fill
                className="object-cover grayscale"
                sizes="(max-width: 1024px) 100vw, 420px"
                priority
              />
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-foreground-muted">
              We define the foundation of your brand voice, visuals, and values
              shaped into a system built for long-term clarity.
            </p>
          </div>

          <div ref={accordionRef} className="min-w-0 w-full">
            {ACCORDION_ITEMS.map((item, itemIndex) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="border-b border-foreground/8 first:border-t first:border-foreground/8"
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? "" : item.id)}
                    className="flex w-full items-start justify-between gap-4 py-5 text-left md:items-center md:gap-6 md:py-7"
                    aria-expanded={isOpen}
                    aria-label={item.title}
                  >
                    <AccordionTitleScrollFill
                      text={item.title}
                      litCount={litCountForAccordionTitle(
                        itemIndex,
                        titleFillProgress,
                        ACCORDION_TITLE_CHAR_LENGTHS,
                      )}
                    />
                    <span
                      className="shrink-0 pt-0.5 text-foreground md:pt-0"
                      aria-hidden
                    >
                      {isOpen ? (
                        <Minus size={22} strokeWidth={1} />
                      ) : (
                        <Plus size={22} strokeWidth={1} />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          height: {
                            type: "spring",
                            bounce: 0.14,
                            duration: 0.5,
                          },
                          opacity: { duration: 0.22 },
                        }}
                        className="overflow-hidden"
                      >
                        <div className="flex w-full min-w-0 flex-col gap-6 pb-10 pt-1 md:gap-8 md:pb-12 lg:gap-10 lg:pb-14">
                          <p className="w-full min-w-0 text-left text-[15px] leading-relaxed text-foreground/90 md:text-base md:leading-relaxed lg:max-w-2xl lg:self-start lg:pt-1">
                            {item.description}
                          </p>
                          <div className="grid w-full min-w-0 grid-cols-2 gap-2 sm:gap-3 lg:ml-auto lg:max-w-[320px]">
                            {item.images.map((img) => (
                              <div
                                key={img.src}
                                className="relative aspect-square overflow-hidden rounded-md bg-neutral-900 sm:rounded-lg"
                              >
                                <Image
                                  src={img.src}
                                  alt={img.alt}
                                  fill
                                  className="object-cover"
                                  sizes="(max-width: 1024px) 46vw, 160px"
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* —— Process —— */}
        <div className="mt-28 md:mt-36">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-foreground-muted">
            [OUR PROCESS]
          </p>
          <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-x-4 lg:gap-y-0">
            {steps.map(({ step, title }) => (
              <div
                key={step}
                className="flex min-w-0 flex-col gap-2 text-left"
              >
                <p className="text-[13px] font-medium tracking-[0.04em] text-foreground md:text-sm">
                  <span className="text-accent">#</span>
                  <span className="text-foreground">{step}</span>
                </p>
                <p className="text-[15px] font-medium leading-snug tracking-tight text-foreground md:text-base">
                  {title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services2;
