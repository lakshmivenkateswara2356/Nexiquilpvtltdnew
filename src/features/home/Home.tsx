import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ExploreSection from "./components/ExploreSection";
import WhatsNewSection from "./components/WhatsNewSection";
import ScrollReveal from "./components/ScrollReveal";
import Customer from "./components/CustomersSection";
import Footer from "./components/FooterSection";


export default function Home() {
  return (
    <div className="w-full overflow-hidden">


      <ScrollReveal>
        <HeroSection />
      </ScrollReveal>

      <ScrollReveal>
        <ExploreSection />
      </ScrollReveal>

       <ScrollReveal>
        <AboutSection />
      </ScrollReveal>

      <ScrollReveal>
        <WhatsNewSection />
      </ScrollReveal>
       
      <ScrollReveal>
        <Customer />
      </ScrollReveal>


      <ScrollReveal>
        <Footer />
      </ScrollReveal>


    </div>
  );
}