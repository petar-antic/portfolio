import { setRequestLocale } from "next-intl/server";
import Header from "../components/header/Header";
import Hero from "../components/sections/Hero";
import Services2 from "../components/sections/Services2";
// import Contact from "../components/sections/Contact";
import Pricing from "../components/sections/Pricing";
import Footer from "../components/sections/Footer";
import PreFooter from "../components/sections/PreFooter";
import Technologies from "../components/sections/Technologies";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function Home({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="flex min-h-screen w-full min-w-0 max-w-full flex-col items-stretch">
      <Header />
      <Hero />
      <main className="relative z-10 flex w-full min-w-0 max-w-full flex-col items-center gap-24 bg-background md:gap-32">
        <Technologies />
        {/* <Services2 /> */}
        <Pricing />
        {/* <Contact /> */}
      </main>
      <PreFooter />
      <Footer />
    </div>
  );
}
