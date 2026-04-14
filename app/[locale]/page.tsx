import { setRequestLocale } from "next-intl/server";
import Header from "../components/header/Header";
import Hero from "../components/sections/Hero";
import Services from "../components/sections/Services";
import Contact from "../components/sections/Contact";
import Footer from "../components/sections/Footer";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function Home({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="flex min-h-screen w-full min-w-0 max-w-full flex-col items-stretch">
      <Header />
      <main className="flex min-h-screen w-full min-w-0 max-w-full flex-col items-stretch justify-between">
        <Hero />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
