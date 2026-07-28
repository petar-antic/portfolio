"use client";

import Image from "next/image";
import Marquee from "react-fast-marquee";
import { technologyLogos } from "@/data/technologies";

const Technologies = () => {
  return (
    <div className="relative mx-auto flex w-full max-w-[1100px] flex-col items-center px-6">
      <div className="relative mx-auto w-full max-w-[620px] px-8 py-12 sm:max-w-[680px] md:max-w-[780px] md:px-10 md:py-14">
        <div className="relative flex flex-col items-center gap-4 overflow-hidden py-3 md:py-4">
          <h2 className="text-[14px] font-medium uppercase tracking-[0.2em] text-foreground-muted">
            [THE STACK I USE]
          </h2>
          <Marquee
            speed={20}
            direction="left"
            autoFill
            gradient
            gradientColor="#050703"
          >
            {technologyLogos.map(({ url, label }, index) => (
              <Image
                key={index}
                src={url}
                alt={label}
                width={160}
                height={24}
                className="mx-8 h-6 w-auto shrink-0 object-contain grayscale"
                unoptimized
              />
            ))}
          </Marquee>
        </div>
      </div>
    </div>
  );
};

export default Technologies;
