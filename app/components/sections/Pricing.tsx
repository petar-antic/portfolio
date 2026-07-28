"use client";

import PricingCard from "../ui/PricingCard";
import { pricingPlans } from "@/data/pricing";

const Pricing = () => {
  return (
    <section id="pricing" className="w-full px-6 py-24 text-foreground md:py-32">
      <div className="mx-auto w-full max-w-[1200px]">
        <p className="text-[14px] font-medium uppercase tracking-[0.2em] text-foreground-muted">
          [PRICING]
        </p>
        <h2 className="mt-3 max-w-xl text-[14px] font-bold leading-tight tracking-[-0.02em]">
          Simple plans for every stage
        </h2>

        <div className="mt-12 flex flex-col items-center gap-6 px-4 py-8 lg:flex-row lg:justify-center">
          {pricingPlans.map((plan, index) => (
            <PricingCard key={plan.id} plan={plan} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
