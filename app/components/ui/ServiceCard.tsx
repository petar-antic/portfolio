"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  tags: string[];
  index?: number;
}

const ease = [0.25, 0.46, 0.45, 0.94] as const;

const ServiceCard = ({
  icon: Icon,
  title,
  description,
  tags,
  index = 0,
}: ServiceCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="group relative rounded-xl border border-foreground/8 bg-background p-6 overflow-hidden cursor-pointer"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.5,
        delay: (index ?? 0) * 0.08,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Header: icon + title */}
      <div className="flex items-center gap-3 mb-4">
        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-foreground/10">
          <motion.div
            className="absolute inset-0 flex items-center justify-center text-foreground"
            animate={{ y: isHovered ? -40 : 0, opacity: isHovered ? 0 : 1 }}
            transition={{ duration: 0.28, ease }}
          >
            <Icon size={20} strokeWidth={1.5} />
          </motion.div>
          <motion.div
            className="absolute inset-0 flex items-center justify-center text-foreground"
            initial={{ y: 40 }}
            animate={{ y: isHovered ? 0 : 40, opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.28, ease }}
          >
            <ArrowUpRight size={20} strokeWidth={2} />
          </motion.div>
        </div>
        <div className="relative h-7 flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            {!isHovered ? (
              <motion.h3
                key="title"
                className="text-lg font-bold text-foreground"
                initial={{ y: 0 }}
                exit={{ y: -28, opacity: 0 }}
                transition={{ duration: 0.28, ease }}
              >
                {title}
              </motion.h3>
            ) : (
              <motion.h3
                key="cta"
                className="text-lg font-bold text-foreground"
                initial={{ y: 28, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -28, opacity: 0 }}
                transition={{ duration: 0.28, ease }}
              >
                Start a project
              </motion.h3>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Body: description - opacity on hover */}
      <motion.p
        className="text-[15px] leading-relaxed text-foreground/70"
        animate={{ opacity: isHovered ? 0.4 : 1 }}
        transition={{ duration: 0.25, ease }}
      >
        {description}
      </motion.p>

      {/* Tags */}
      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-foreground/8 px-3 py-1.5 text-xs text-foreground/70"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

export default ServiceCard;
