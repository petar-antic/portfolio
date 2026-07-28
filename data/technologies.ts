import type { TechnologyLogo } from "@/types/technologies";

const clientId = process.env.NEXT_PUBLIC_BRANDFETCH_CLIENT_ID;

export const technologyLogos: TechnologyLogo[] = [
  {
    url: `https://cdn.brandfetch.io/idREYlLkpD/theme/dark/id-H4pLvmU.svg?c=${clientId}`,
    label: "React.js",
  },
  {
    url: `https://cdn.brandfetch.io/id2alue-rx/w/394/h/80/theme/light/logo.png?c=${clientId}`,
    label: "Next.js",
  },
  {
    url: `https://cdn.brandfetch.io/idsSceG8fK/theme/light/logo.svg?c=${clientId}`,
    label: "Supabase",
  },
  {
    url: `https://cdn.brandfetch.io/idZHcZ_i7F/theme/dark/symbol.svg?c=${clientId}`,
    label: "Figma",
  },
  {
    url: `https://cdn.brandfetch.io/idMNEQh7-0/theme/light/idRdv9feSw.svg?c=${clientId}`,
    label: "TailwindCSS",
  },
  {
    url: `https://cdn.brandfetch.io/idCeIE9B96/theme/light/logo.svg?c=${clientId}`,
    label: "Framer",
  },
];
