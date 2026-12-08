import { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { ThemeProvider, useTheme } from "./context/ThemeContext";

import {
  Contact,
  Experience,
  Hero,
  Navbar,
  Tech,
  Works,
  Footer,
  Achievements,
  ScrollProgress,
  ScrollToTop,
  CommandPalette,
  SectionRail,
} from "./components";

const MainLayout = () => {
  const { theme } = useTheme();
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#08090B] text-[#F5F7FA] font-sans overflow-x-hidden">
      <Analytics />
      <SpeedInsights />
      <ScrollProgress />
      <ScrollToTop />
      <SectionRail />

      {/* Global Command Palette Modal */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        setIsOpen={setIsCommandPaletteOpen}
      />

      {/* Restrained Atmospheric Background Layer */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      >
        {/* Subtle Architectural Grid Masked at Top */}
        <div
          className="absolute inset-0 bg-architectural-grid opacity-60"
          style={{
            maskImage:
              "radial-gradient(ellipse 80% 60% at 50% 0%, #000 35%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 60% at 50% 0%, #000 35%, transparent 100%)",
          }}
        />

        {/* Single Top-Center Ambient Spotlight */}
        <div
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[460px] rounded-full blur-[120px] opacity-[0.14] transition-colors duration-700"
          style={{
            background: `radial-gradient(circle, ${theme.color} 0%, ${theme.secondary} 45%, transparent 75%)`,
          }}
        />

        {/* Fine Surface Noise Texture */}
        <div className="absolute inset-0 bg-noise-overlay opacity-[0.025]" />
      </div>

      {/* Navigation */}
      <Navbar openCommandPalette={() => setIsCommandPaletteOpen(true)} />

      {/* Main Content */}
      <main className="relative z-10">
        <Hero />

        <div className="border-t border-white/[0.05] bg-[#0D0F13]/40">
          <Experience />
        </div>

        <div className="border-t border-white/[0.05]">
          <Works />
        </div>

        <div className="border-t border-white/[0.05] bg-[#0D0F13]/40">
          <Tech />
        </div>

        <div className="border-t border-white/[0.05]">
          <Achievements />
        </div>

        <div className="border-t border-white/[0.05] bg-[#0D0F13]/50">
          <Contact />
        </div>
      </main>

      <Footer />
    </div>
  );
};

const App = () => {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <BrowserRouter>
          <MainLayout />
        </BrowserRouter>
      </ThemeProvider>
    </MotionConfig>
  );
};

export default App;
