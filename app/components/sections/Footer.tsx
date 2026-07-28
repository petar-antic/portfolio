"use client";

import Link from "next/link";

const navLinks = [
  { href: "#sections", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

const socialLinks = [
  { href: "https://www.linkedin.com/in/petar-antic/", label: "LinkedIn" },
  { href: "https://github.com/petar-antic/", label: "GitHub" },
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
    <footer className="relative z-10 w-full bg-background pt-16">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 md:px-12 lg:px-16">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between md:gap-8">
          {/* Inquiries - left */}
        <div>
          <p className="text-sm text-gray-500">(Inquiries)</p>
          <a
            href="mailto:hello@antic.dev"
            className="mt-1 block text-lg font-semibold text-foreground hover:text-foreground/80 transition-colors"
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
                    className="text-base font-medium text-foreground hover:text-foreground/80 transition-colors"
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
                    className="text-base font-medium text-foreground hover:text-foreground/80 transition-colors"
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
          <span className="text-[72px] font-black tracking-tight leading-reverse text-foreground md:text-[144px] lg:text-[215px]">
            antic.dev
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
