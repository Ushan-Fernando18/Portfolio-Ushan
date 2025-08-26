import Navigation from "@/components/navigation";
import Hero from "@/components/Hero";
import Projects from "@/components/projects";
import Skills from "@/components/skills";
import Education from "@/components/education";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default function Page() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navigation />
      <Hero />
      <Education /> 
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </main>
  );
}
