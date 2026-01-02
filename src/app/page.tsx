import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import AboutSnippet from "@/components/home/AboutSnippet";
import Testimonials from "@/components/home/Testimonials";
import { CTA } from "@/components/shared/CTA";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Hero />
      <Services />
      <AboutSnippet />
      <CTA />
      <Testimonials />
    </main>
  );
}
