import React from 'react';
import Hero from '../components/home/Hero';
import FestiveHero from '../components/festive/FestiveHero';
import ClientStrip from '../components/home/ClientStrip';
import EditorialStatement from '../components/home/EditorialStatement';
import FeaturedWorkShowcase from '../components/home/FeaturedWorkShowcase';
import ProcessRoadmap from '../components/home/ProcessRoadmap';
import DisciplinesCapabilities from '../components/home/DisciplinesCapabilities';
import FinalCTA from '../components/home/FinalCTA';
import { FESTIVE } from '../data/festive';

interface HomePageProps {
  onNavigate?: (route: string) => void;
}

export const HomePage: React.FC<HomePageProps> = () => {
  return (
    <div className="relative w-full bg-[var(--color-bg)] text-[var(--color-text)]">
      {/* 01 — Hero (festive viewfinder + offer during the season) */}
      {FESTIVE.enabled ? <FestiveHero /> : <Hero />}

      {/* Always-visible client logos */}
      <ClientStrip />

      {/* 02 — The Philosophy */}
      <EditorialStatement />

      {/* 03 — Featured Work Showcase */}
      <FeaturedWorkShowcase />

      {/* 04 — Process roadmap (Idea → Storyboard → Shoot → Craft → Launch) */}
      <ProcessRoadmap />

      {/* 05 — Disciplines & Capabilities */}
      <DisciplinesCapabilities />

      {/* 06 — Get in Touch */}
      <FinalCTA />
    </div>
  );
};

export default HomePage;
