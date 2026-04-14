"use client";

import ServiceCard from "../ui/ServiceCard";
import { Monitor, Smartphone, Lightbulb, ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

const services: {
  icon: LucideIcon;
  title: string;
  description: string;
  tags: string[];
}[] = [
  {
    icon: Monitor,
    title: "Website Design & Development",
    description:
      "Get a unique website built by a hybrid designer-developer. I combine modern aesthetics with robust coding and advanced SEO to create a fast, sales-focused digital experience.",
    tags: ["Landing pages", "Custom code", "SEO", "+more"],
  },
  {
    icon: Smartphone,
    title: "UI/UX Design",
    description:
      "Elevate your user experience. I design intuitive, high-converting interfaces for web and mobile apps that strengthen your brand value.",
    tags: ["Web & app design", "Prototyping", "Design system", "+more"],
  },
  {
    icon: Lightbulb,
    title: "Strategic Consultations",
    description:
      "Get clarity on your next digital move. Whether it's a website audit, a redesign roadmap, or brainstorming custom AI workflows, I provide actionable insights tailored to your goals.",
    tags: ["Website audit", "Roadmap", "AI workflows", "+more"],
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="relative w-full flex flex-col items-center justify-center px-6 py-32"
    >
      <div className="w-full max-w-[1440px]">
        {/* Upper: two columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-16">
          {/* Left column */}
          <div>
            <span className="text-sm font-medium text-[#f97316] uppercase tracking-wider">
              Behind the Designs
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Shaping Experiences That Make Life Simpler
            </h2>
          </div>
          {/* Right column */}
          <div className="flex flex-col justify-center">
            <p className="text-lg text-white/90 leading-relaxed">
              I&apos;m a product designer focused on building clean, intuitive
              interfaces that solve real-world problems.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-6">
              <p className="text-sm text-white/50">
                Let&apos;s Build Something
                <br />
                Meaningful Together
              </p>
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f97316] text-white text-[15px] font-medium hover:bg-[#ea580c] transition-colors w-fit shrink-0"
              >
                Get in touch
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                  <ArrowUpRight size={16} strokeWidth={2} />
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Lower: three cards horizontal */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              description={service.description}
              tags={service.tags}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
