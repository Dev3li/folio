import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import About from "@/sections/About";
import Connect from "@/sections/Connect";
import Hero from "@/sections/hero/Hero";
import Services from "@/sections/Services";
import Skills from "@/sections/skills/Skills";
import Work from "@/sections/work/Work";


function Divider() {
  return (
    <div className="flex items-center gap-3 px-6 md:px-12 max-w-4xl mx-auto">
      <span className="flex-1 h-[1px] bg-ink/8" />
      <span className="font-hand text-xs text-ink/20 select-none">✦</span>
      <span className="flex-1 h-[1px] bg-ink/8" />
    </div>
  );
}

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
