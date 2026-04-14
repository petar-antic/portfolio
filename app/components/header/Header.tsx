"use client";

import { useMemo, useState } from "react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import LanguageSwitcher from "./LanguageSwitcher";

const scrollToSection = (
  e: React.MouseEvent<HTMLAnchorElement>,
  href: string,
) => {
  if (href.startsWith("#")) {
    e.preventDefault();
    document
      .getElementById(href.slice(1))
      ?.scrollIntoView({ behavior: "smooth" });
  }
};

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = useTranslations("Navbar");

  const links = useMemo(
    () => [
      { id: 1, href: "#services", label: t("services") },
      { id: 2, href: "#projects", label: t("projects") },
      { id: 3, href: "#contact", label: t("contact") },
    ],
    [t],
  );

  const closeMenu = () => setMobileOpen(false);
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    scrollToSection(e, href);
    closeMenu();
  };

  return (
    <header className="absolute w-full top-5 z-50 flex justify-center">
      <div className="flex w-full min-w-0 items-center justify-between px-6 sm:px-8 md:px-12 lg:px-16">
        <span className="shrink-0 text-white text-[18px]">{t("brand")}</span>

        {/* Desktop nav */}
        <nav className="hidden lg:flex lg:items-center lg:gap-10 xl:gap-14">
          <ul className="group flex items-center gap-12 xl:gap-20">
            {links.map((link, i) => (
              <motion.li
                key={link.id}
                custom={i}
                variants={{
                  hidden: { opacity: 0, y: -20 },
                  visible: (i: number) => ({
                    opacity: 1,
                    y: 0,
                    transition: { delay: i * 0.1 + 0.8 },
                  }),
                }}
                initial="hidden"
                animate="visible"
              >
                <Link
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="group/link relative block pr-7"
                >
                  <span
                    className="relative text-[16px] font-medium text-white transition-colors duration-[500ms] 
                    group-has-[a:hover]:text-white/50 group-hover/link:!text-white group-hover/link:after:w-full after:absolute after:bottom-0 after:left-0 after:block after:h-px after:w-0 after:bg-white after:content-[''] after:transition-[width] after:duration-[500ms]"
                  >
                    {link.label}
                  </span>
                  <span className="absolute -top-1 right-1 flex items-center justify-center text-[12px] font-bold text-white/50">
                    {String(link.id).padStart(2, "0")}
                  </span>
                </Link>
              </motion.li>
            ))}
            <motion.li
              key="language"
              custom={links.length}
              variants={{
                hidden: { opacity: 0, y: -20 },
                visible: (i: number) => ({
                  opacity: 1,
                  y: 0,
                  transition: { delay: i * 0.1 + 0.8 },
                }),
              }}
              initial="hidden"
              animate="visible"
              className="flex items-center"
            >
              <LanguageSwitcher />
            </motion.li>
          </ul>
        </nav>

        {/* Mobile hamburger */}
        <div className="flex items-center gap-3 lg:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="z-50 flex size-10 shrink-0 items-center justify-center text-white"
            aria-label={mobileOpen ? t("closeMenu") : t("openMenu")}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/90 lg:hidden"
            onClick={closeMenu}
            aria-hidden
          />
        )}
      </AnimatePresence>

      {/* Mobile nav links */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-24 right-6 z-50 flex flex-col gap-6 lg:hidden"
          >
            {links.map((link) => (
              <Link
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="group/link relative block pr-9"
              >
                <span className="relative text-[18px] font-medium text-white">
                  {link.label}
                </span>
                <span className="absolute -top-1 right-1 text-[14px] font-black text-white/50">
                  {String(link.id).padStart(2, "0")}
                </span>
              </Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
