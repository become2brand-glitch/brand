import React from "react";
import Navbar from "../components/landing/Navbar";
import HeroSection from "../components/landing/HeroSection";
import PainSection from "../components/landing/PainSection";
import SolutionSection from "../components/landing/SolutionSection";
import ResultsSection from "../components/landing/ResultsSection";

import CaseStudySection from "../components/landing/CaseStudySection";
import FitSection from "../components/landing/FitSection";
import AboutSection from "../components/landing/AboutSection";
import ServicesSection from "../components/landing/ServicesSection";

import ContactSection from "../components/landing/ContactSection";
import TestimonialsVideos from "../components/landing/TestimonialsVideos";
import YouTubeCTA from "../components/landing/YouTubeCTA";
import Footer from "../components/landing/Footer";

export default function Home() {
  return (
    <div dir="rtl" className="font-heebo overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <PainSection />
      <SolutionSection />
      <ResultsSection />
      <TestimonialsVideos />
      <YouTubeCTA />

      <ServicesSection />
      <FitSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </div>
  );
}