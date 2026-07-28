import { ArrowUpRight } from "lucide-react";
import type { PricingPlan } from "@/types/pricing";

export const pricingPlans: PricingPlan[] = [
  {
    id: "starter",
    title: "Starter Kit",
    price: "€999",
    features: [
      { text: "Premium Template Design", icon: ArrowUpRight },
      { text: "Up to 3 Pages", icon: ArrowUpRight },
      { text: "2 Rounds of Revisions", icon: ArrowUpRight },
      {
        text: "Basic SEO Setup (To get you found on Google)",
        icon: ArrowUpRight,
      },
      {
        text: "Fully Responsive (Mobile, Tablet & Desktop)",
        icon: ArrowUpRight,
      },
      { text: "Email Support", icon: ArrowUpRight },
    ],
    cta: "Get started",
  },
  {
    id: "premium",
    title: "Premium",
    price: "Starts at €2,000",
    features: [
      { text: "100% Custom Design", icon: ArrowUpRight },
      { text: "5 Pages", icon: ArrowUpRight },
      { text: "3 Rounds of Revisions", icon: ArrowUpRight },
      { text: "Technical SEO & Speed Optimization", icon: ArrowUpRight },
      {
        text: "Fully Responsive (Mobile, Tablet & Large Screens)",
        icon: ArrowUpRight,
      },
      { text: "Advanced Animations & Interactions", icon: ArrowUpRight },
      { text: "Complex Functionality (CMS, Integrations)", icon: ArrowUpRight },
      { text: "WhatsApp & Email Support", icon: ArrowUpRight },
    ],
    cta: "Get started",
  },
  {
    id: "custom",
    title: "Custom",
    price: "Let's talk",
    features: [],
    cta: "Book a call",
    footer: "Tailored scope & timeline",
    footerLink: "Learn more",
    highlighted: true,
  },
];
