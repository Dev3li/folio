import Hero from "@/sections/hero/Hero";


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
        {/*  <About />
        <Divider />
        <Skills />
        <Divider />
        <Services />
        <Divider />
        <Work />
        <Divider />
        <Connect /> */}
      </main>
      {/* <Footer />
      <ScrollToTop /> */}
    </>
  );
}
