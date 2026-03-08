import { useState, useEffect } from "react";
import { CountdownScreen } from "./components/CountdownScreen";
import { UnlockTransition } from "./components/UnlockTransition";
import { PhotoGallery } from "./components/PhotoGallery";
import { MusicSection } from "./components/MusicSection";
import { FinalMessage } from "./components/FinalMessage";
import { MusicPlayer } from "./components/MusicPlayer";

export default function App() {
  const targetDate = new Date("2026-03-09T00:00:00");
  
  // State management
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showTransition, setShowTransition] = useState(false);
  const [transitionComplete, setTransitionComplete] = useState(false);

  // Calculate time remaining
  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        // Time's up! Unlock the site
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        if (!isUnlocked) {
          setIsUnlocked(true);
          setShowTransition(true);
        }
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  // MODO DE DESENVOLVIMENTO: Descomente para pular a contagem regressiva
  // useEffect(() => {
  //   setIsUnlocked(true);
  //   setTransitionComplete(true);
  // }, []);

  const handleTransitionComplete = () => {
    setShowTransition(false);
    setTransitionComplete(true);
  };

  // Show countdown screen
  if (!isUnlocked) {
    return <CountdownScreen timeLeft={timeLeft} />;
  }

  // Show unlock transition
  if (showTransition) {
    return <UnlockTransition onComplete={handleTransitionComplete} />;
  }

  // Show main content after unlock
  if (transitionComplete) {
    return (
      <div className="min-h-screen">
        <PhotoGallery />
        <MusicSection />
        <FinalMessage />
        <MusicPlayer />
      </div>
    );
  }

  return null;
}