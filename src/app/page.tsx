import { Credentials } from "@/components/Certifications";
import { Experience } from "@/components/Experience";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MotionProvider } from "@/components/MotionProvider";
import { Projects } from "@/components/Projects";
import { About, Contact, Footer, Skills } from "@/components/Sections";
import { ToTop } from "@/components/ToTop";
import { getGitHubData } from "@/lib/github";

export default async function Home() {
  // Cached GitHub data (refreshed in the background about once an hour)
  const github = await getGitHubData();

  return (
    <MotionProvider>
      <Header />
      <main className="wrap">
        <Hero />
        <About />
        <Projects stats={github.repos} />
        <Experience />
        <Credentials />
        <Skills />
        <Contact github={github} />
      </main>
      <Footer />
      <ToTop />
    </MotionProvider>
  );
}
