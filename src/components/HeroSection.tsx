import { ArrowRight, Clock, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
{ icon: Clock, value: "500+", label: "Hours Saved" },
{ icon: Users, value: "50+", label: "Leads Generated" },
{ icon: Zap, value: "25+", label: "APIs Integrated" }];


const HeroSection = () => {
  const scrollToProjects = () => {
    const element = document.querySelector("#projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return;


































































};

export default HeroSection;