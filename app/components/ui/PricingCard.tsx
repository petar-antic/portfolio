"use client";

import { motion } from "motion/react";
import type { PricingPlan } from "@/types/pricing";

type PricingCardProps = {
  plan: PricingPlan;
  index?: number;
};

const cardGlowStyle = {
  backgroundColor: "var(--background)",
  backgroundImage:
    "linear-gradient(to bottom, var(--background) 0%, #ffffff0f 100%)",
} as const;

const PricingCardContent = ({ plan }: { plan: PricingPlan }) => {
  const hasFeatureList =
    Boolean(plan.includesFrom) || plan.features.length > 0;

  return (
    <>
      <h3 className="text-[24px] font-semibold leading-none tracking-[-0.02em] text-foreground">
        {plan.title}
      </h3>

      <div className="mt-8 border-t border-foreground/8 pt-8">
        <p className="text-[14px] font-semibold leading-snug text-foreground">
          {plan.price}
        </p>
      </div>

      {hasFeatureList ? (
        <div className="mt-8 flex min-h-0 flex-1 flex-col overflow-y-auto border-t border-foreground/8 pt-8">
          {plan.includesFrom ? (
            <p className="mb-5 text-[14px] text-foreground-muted">
              Everything from{" "}
              <span className="text-foreground/70">{plan.includesFrom}</span>,
              plus:
            </p>
          ) : null}
          <ul className="space-y-3.5">
            {plan.features.map(({ text, icon: Icon }) => (
              <li key={text} className="flex items-start gap-3">
                <Icon
                  className="mt-0.5 h-4 w-4 shrink-0 text-foreground/80"
                  strokeWidth={1.75}
                />
                <span className="text-[14px] leading-snug text-foreground/80">
                  {text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="min-h-0 flex-1" aria-hidden />
      )}

      <div className="mt-8 flex flex-col items-center gap-3 pt-2">
        <button
          type="button"
          className={`mx-auto h-[35px] w-[330px] max-w-full rounded-[100px] text-[15px] font-medium transition-colors ${
            plan.highlighted
              ? "bg-accent text-foreground hover:bg-accent-hover"
              : "bg-brown text-foreground hover:bg-rust"
          }`}
        >
          {plan.cta}
        </button>
        {plan.footer ? (
          <p className="text-center text-[14px] leading-relaxed text-foreground-muted">
            {plan.footer}
            {plan.footerLink ? (
              <>
                {" "}
                <button
                  type="button"
                  className="text-[14px] font-semibold text-foreground/70 transition-colors hover:text-foreground"
                >
                  {plan.footerLink}
                </button>
              </>
            ) : null}
          </p>
        ) : null}
      </div>
    </>
  );
};

const PricingCard = ({ plan, index = 0 }: PricingCardProps) => {
  return (
    <motion.article
      className="relative flex h-[530px] w-full max-w-[390px] shrink-0 flex-col overflow-hidden rounded-3xl border border-foreground/8 p-8 lg:w-[390px]"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.55,
        delay: index * 0.12,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl"
        style={cardGlowStyle}
        aria-hidden
      />
      <div className="relative z-10 flex min-h-0 flex-1 flex-col">
        <PricingCardContent plan={plan} />
      </div>
    </motion.article>
  );
};

export default PricingCard;
