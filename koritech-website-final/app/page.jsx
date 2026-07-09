import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import WhyKoritech from "@/components/WhyKoritech";
import ExamPilot from "@/components/ExamPilot";
import Portfolio from "@/components/Portfolio";
import Clients from "@/components/Clients";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyKoritech />
        <ExamPilot />
        <Portfolio />
        <Clients />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
