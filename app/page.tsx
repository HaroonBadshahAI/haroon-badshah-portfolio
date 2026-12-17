import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Journey from "@/components/Journey";
import Skills from "@/components/Skills";
import Axon from "@/components/Axon";
import Watch from "@/components/Watch";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Projects />
        <Journey />
        <Skills />
        <Axon />
        <Watch />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
