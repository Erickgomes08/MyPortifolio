import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Design } from "@/components/sections/Design";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Stack } from "@/components/sections/Stack";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Projects />
      <Design />
      <Stack />
      <Contact />
    </main>
  );
}
