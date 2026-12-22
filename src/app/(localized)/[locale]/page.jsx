import Divider from "@/components/Divider";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import About from "@/sections/About";
import Connect from "@/sections/Connect";
import Hero from "@/sections/hero/Hero";
import Services from "@/sections/Services";
import Skills from "@/sections/skills/Skills";
import Work from "@/sections/work/Work";


export default async function HomePage({params}) {
  const { locale } = await params;
  return (
    <>
      <main className="relative z-10 max-w-4xl mx-auto">
        <Hero locale={locale} />
        <Divider />
        <About locale={locale} />
        <Divider />
        <Skills  locale={locale} />
        <Divider />
        <Services locale={locale} />
        <Divider />
        <Work locale={locale} />
        <Divider />
        <Connect locale={locale} />
      </main>
      <Footer locale={locale} />
      <ScrollToTop />
    </>
  );
}
