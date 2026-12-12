import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Skills from "@/sections/Skills";
import Learning from "@/sections/Learning";
import Services from "@/sections/Services";
import Work from "@/sections/Work";
import Connect from "@/sections/Connect";
import ScrollToTop from "@/components/ScrollToTop";
import Footer from "@/components/Footer";
import PathMap from "@/sections/PathMap";

function Divider() {
  return (
    <div className="flex items-center gap-3 px-6 md:px-12 max-w-4xl mx-auto">
      <span className="flex-1 h-[1px] bg-ink/8" />
      <span className="font-hand text-xs text-ink/20 select-none">✦</span>
      <span className="flex-1 h-[1px] bg-ink/8" />
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <main className="relative z-10 max-w-4xl mx-auto">
        <Hero />
        <Divider />
        <About />
        <Divider />
        <Learning />
        <Divider />
        {/* <PathMap/> */}
        <Skills />
        <Divider />
        <Services />
        <Divider />
        <Work />
        <Divider />
        <Connect />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
