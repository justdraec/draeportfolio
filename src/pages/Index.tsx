import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import HowWeWorkSection from "@/components/HowWeWorkSection";
import ProjectsSection from "@/components/ProjectsSection";
import AppsSection from "@/components/AppsSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative">
      <CustomCursor />
      <Navigation />
      <main>
        <HeroSection />
        <HowWeWorkSection />
        <ProjectsSection />
        <AppsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
