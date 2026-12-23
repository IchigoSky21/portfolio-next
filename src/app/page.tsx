import { Certifications } from "@/components/Certifications";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MotionProvider } from "@/components/MotionProvider";
import { Projects } from "@/components/Projects";
import { About, Contact, Experience, Footer, Skills } from "@/components/Sections";
import { ToTop } from "@/components/ToTop";

export default function Home() {
  return (
    <MotionProvider>
      <Header />
      <main className="wrap">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Certifications />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <ToTop />
    </MotionProvider>
  );
}
