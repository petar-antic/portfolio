import type { LucideIcon } from "lucide-react";

export type PricingFeature = {
  text: string;
  icon: LucideIcon;
};

export type PricingPlan = {
  id: string;
  title: string;
  price: string;
  includesFrom?: string;
  features: PricingFeature[];
  cta: string;
  footer?: string;
  footerLink?: string;
  highlighted?: boolean;
};
