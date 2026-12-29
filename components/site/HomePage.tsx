"use client";

import { useState } from "react";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PartnersSection } from "@/components/sections/PartnersSection";
import { ShowsSection } from "@/components/sections/ShowsSection";
import { StormenSection } from "@/components/sections/StormenSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { ScrollReveal } from "@/components/site/ScrollReveal";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteNav } from "@/components/site/SiteNav";

export function HomePage() {
  const [pathIndex, setPathIndex] = useState(0);

  return (
    <LanguageProvider>
      <SiteNav />
      <main>
        <HeroSection />
        <WorkSection />
        <AboutSection />
        <EducationSection onEnquire={() => setPathIndex(0)} />
        <ShowsSection />
        <StormenSection />
        <PartnersSection />
        <ContactSection pathIndex={pathIndex} onSelectPath={setPathIndex} />
      </main>
      <SiteFooter />
      <ScrollReveal />
    </LanguageProvider>
  );
}
