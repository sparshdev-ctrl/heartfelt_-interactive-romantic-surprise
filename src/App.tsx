import React, { useState, useEffect } from 'react';
import { LoadingScreen } from './components/LoadingScreen';
import { CursorTrail } from './components/CursorTrail';
import { FloatingHeartsBg } from './components/FloatingHeartsBg';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { LoveCounter } from './components/LoveCounter';
import { MemoryTimeline } from './components/MemoryTimeline';
import { PolaroidGallery } from './components/PolaroidGallery';
import { ReasonsGrid } from './components/ReasonsGrid';
import { LoveLetter } from './components/LoveLetter';
import { OurSong } from './components/OurSong';
import { RelationshipJourney } from './components/RelationshipJourney';
import { FutureDreams } from './components/FutureDreams';
import { ProposalSection } from './components/ProposalSection';
import { Footer } from './components/Footer';
import { SurpriseModal } from './components/SurpriseModal';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('romantic_theme') as 'light' | 'dark') || 'light';
  });
  const [surpriseModalOpen, setSurpriseModalOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('romantic_theme', theme);
  }, [theme]);

  // Set document title
  useEffect(() => {
    document.title = "Happy Girlfriend's Day ❤️ | Our Love Story";
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh', width: '100%' }}>
      {/* Loading Screen Overlay */}
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      {/* Mouse Heart Trail Particles */}
      <CursorTrail />

      {/* Ambient Floating Hearts Background */}
      <FloatingHeartsBg />

      {/* Sticky Glassmorphism Navigation */}
      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenSurprise={() => setSurpriseModalOpen(true)}
      />

      {/* Main Page Sections */}
      <main>
        {/* 1. Hero Section */}
        <HeroSection onOpenSurprise={() => setSurpriseModalOpen(true)} />

        {/* 2. Live Love Counter */}
        <LoveCounter />

        {/* 3. Memory Timeline */}
        <MemoryTimeline />

        {/* 4. Polaroid Gallery */}
        <PolaroidGallery />

        {/* 5. 30 Reasons Why I Love You */}
        <ReasonsGrid />

        {/* 6. Interactive Wax-Sealed Love Letter */}
        <LoveLetter />

        {/* 7. "Our Song" Audio Player */}
        <OurSong />

        {/* 8. Relationship Milestones Journey */}
        <RelationshipJourney />

        {/* 9. Future Dreams */}
        <FutureDreams />

        {/* 10. Final Proposal Section */}
        <ProposalSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Surprise Modal Dialog */}
      <SurpriseModal
        isOpen={surpriseModalOpen}
        onClose={() => setSurpriseModalOpen(false)}
      />
    </div>
  );
}
