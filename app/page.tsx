import Hero from "@/components/sections/Hero";
import StatsAndAbout from "@/components/sections/Stats";
import Divisions from "@/components/sections/Divisions";
import Projects from "@/components/sections/Projects";
import News from "@/components/sections/News";
import Partners from "@/components/sections/Partners";
import Quote from "@/components/sections/Quote";
import Awards from "@/components/sections/Awards";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
    <main className="relative bg-brand-bg">
      <Hero />
      <div className="relative -mt-[1px] z-10">
        <StatsAndAbout />
      </div>
      <div className="section-overlap">
        <Divisions />
      </div>
      <div className="section-overlap">
        <Projects />
      </div>
      <div className="section-overlap">
        <News />
      </div>
      <div className="section-overlap">
        <Partners />
      </div>
      <div className="section-overlap">
        <Quote />
      </div>
      <div className="section-overlap">
        <Awards />
      </div>
      <div className="section-overlap">
        <Contact />
      </div>
      <Footer />
    </main>
    </>
  );
}
