"use client";

import Image from "next/image";
import Marquee from "react-fast-marquee";

const clientId = process.env.NEXT_PUBLIC_BRANDFETCH_CLIENT_ID;

const logos: { logo: string; label: string; scale?: number }[] = [
  {
    logo: `https://cdn.brandfetch.io/idREYlLkpD/theme/dark/id-H4pLvmU.svg?c=${clientId}`,
    label: "React.js",
    scale: 0.75,
  },
  {
    logo: `https://cdn.brandfetch.io/id2alue-rx/w/394/h/80/theme/light/logo.png?c=${clientId}`,
    label: "Next.js",
  },
  {
    logo: `https://cdn.brandfetch.io/idsSceG8fK/theme/light/logo.svg?c=${clientId}`,
    label: "Supabase",
    scale: 1.5,
  },
  {
    logo: `https://cdn.brandfetch.io/idZHcZ_i7F/theme/dark/symbol.svg?c=${clientId}`,
    label: "Figma",
    scale: 0.75,
  },
  {
    logo: `https://cdn.brandfetch.io/idMNEQh7-0/theme/light/idRdv9feSw.svg?c=${clientId}`,
    label: "TailwindCSS",
    scale: 1.5,
  },
  {
    logo: `https://cdn.brandfetch.io/idCeIE9B96/theme/light/logo.svg?c=${clientId}`,
    label: "Framer",
    scale: 1.25,
  },
];

const LogoMarquee = () => {
  return (
    <Marquee
      speed={20}
      gradient={true}
      gradientColor="#141414"
      direction="left"
      autoFill={true}
      className="py-16 overflow-hidden rounded-b-[70px]"
    >
      {logos.map(({ logo, label, scale = 1 }, index) => (
        <div
          key={index}
          className="relative mx-14 flex h-[67px] w-[120px] flex items-center justify-center lg:mx-24"
        >
          <Image
            src={logo}
            alt={label}
            fill
            className="object-contain grayscale-[100%]"
            style={{ transform: `scale(${scale})` }}
            unoptimized
          />
        </div>
      ))}
    </Marquee>
  );
};

export default LogoMarquee;
