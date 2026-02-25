import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
import { Gallery } from "@/components/Gallery";
import { CaseStudies } from "@/components/CaseStudies";
import { Reviews } from "@/components/Reviews";
import { About } from "@/components/About";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-orange-100 selection:text-orange-900">
      <Header />
      <main>
        <Hero />
        <Process />
        <Services />
        <Gallery />
        <CaseStudies />
        <Reviews />
        <About />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
