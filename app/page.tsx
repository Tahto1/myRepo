import About from "@/components/About/About";
import Contact from "@/components/Contact/Contact";
import HeaderNav from "@/components/header/HeaderNav";
import Projects from "@/components/Projects/Projects";
import Skills from "@/components/Skills/Skills";

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeaderNav />

      <main className="flex flex-col ">
        <About />

        <Skills />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}
