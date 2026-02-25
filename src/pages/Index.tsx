import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import StackSection from "@/components/StackSection";
import AutomationMapSection from "@/components/AutomationMapSection";
import AboutSection from "@/components/AboutSection";
import HowWeWorkSection from "@/components/HowWeWorkSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background dot-pattern">
      <Navigation />
      <main>
        <HeroSection />
        <ProjectsSection />
        <StackSection />
        <AutomationMapSection />
        <AboutSection />
        <HowWeWorkSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
