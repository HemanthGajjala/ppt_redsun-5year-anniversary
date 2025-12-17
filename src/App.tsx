import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'motion/react';
import { Header } from './components/Header';
import { OpeningSlide } from './components/OpeningSlide';
import { OriginStory } from './components/OriginStory';
import { Timeline } from './components/Timeline';
import { CoreValues } from './components/CoreValues';
import { Challenges } from './components/Challenges';
import { Culture } from './components/Culture';
import { Vision } from './components/Vision';
import { EmployeeImpact } from './components/EmployeeImpact';
import { ThankYou } from './components/ThankYou';
import { Celebration } from './components/Celebration';
import { Awards } from './components/Awards';

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showAwards, setShowAwards] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleGoToAwards = () => {
    setShowAwards(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToPresentation = () => {
    setShowAwards(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (showAwards) {
    return <Awards onBack={handleBackToPresentation} />;
  }

  return (
    <div ref={containerRef} className="bg-[#0a0a0a] text-white overflow-x-hidden">
      <Header />
      <OpeningSlide />
      <OriginStory />
      <Timeline />
      <CoreValues />
      <Challenges />
      <Culture />
      <Vision />
      <EmployeeImpact />
      <ThankYou />
      <Celebration onGoToAwards={handleGoToAwards} />
    </div>
  );
}