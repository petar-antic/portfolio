"use client";

import Link from "next/link";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

const socialLinks = [
  { href: "https://linkedin.com", label: "LinkedIn" },
  { href: "https://github.com", label: "GitHub" },
];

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

const Footer = () => {
  return (
    <footer className="w-full bg-black pt-16">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 md:px-12 lg:px-16">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between md:gap-8">
          {/* Inquiries - left */}
        <div>
          <p className="text-sm text-gray-500">(Inquiries)</p>
          <a
            href="mailto:hello@antic.dev"
            className="mt-1 block text-lg font-semibold text-white hover:text-white/80 transition-colors"
          >
            hello@antic.dev
          </a>
        </div>

        {/* Socials & Navigation - right */}
        <div className="flex gap-16 sm:gap-24">
          <div>
            <p className="text-sm text-gray-500">(socials)</p>
            <ul className="mt-1 space-y-1">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-medium text-white hover:text-white/80 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm text-gray-500">(navigation)</p>
            <ul className="mt-1 space-y-1">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="text-base font-medium text-white hover:text-white/80 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        </div>

        {/* Brand - bottom center */}
        <div className="mt-16 flex justify-center md:mt-24">
          <span className="text-[72px] font-bold tracking-tight leading-none text-white md:text-[144px] lg:text-[215px]">
            antic.dev
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
