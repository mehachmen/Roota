"use client"

import { AnimatedNodeGraph } from "@/components/animated-node-graph"
import { HeroSection } from "@/components/sections/hero-section"
import { AboutSection } from "@/components/sections/about-section"
import { ProblemSection } from "@/components/sections/problem-section"
import { SolutionSection } from "@/components/sections/solution-section"
import { AudienceSection } from "@/components/sections/audience-section"
import { FeaturesSection } from "@/components/sections/features-section"
import { SurveySection } from "@/components/sections/survey-section"
import { CTASection } from "@/components/sections/cta-section"
import { Footer } from "@/components/sections/footer"

export default function RootALandingPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      {/* Animated background */}
      <AnimatedNodeGraph />

      {/* Content */}
      <div className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ProblemSection />
        <SolutionSection />
        <AudienceSection />
        <FeaturesSection />
        <SurveySection />
        <CTASection />
        <Footer />
      </div>
    </main>
  )
}
