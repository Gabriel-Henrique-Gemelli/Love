import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Music, Volume2, VolumeX } from "lucide-react";

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowControls(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.08;
    }
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {});
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <>
      {/* Ana Júlia – Los Hermanos (coloque o arquivo ana-julia.mp3 em src/Assets/) */}
      <audio ref={audioRef} loop>
        <source src="/src/Assets/ana-julia.mp3" type="audio/mpeg" />
      </audio>

      {/* Floating music control */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
        className="fixed bottom-8 right-8 z-40"
        onMouseEnter={() => setShowControls(true)}
        onMouseLeave={() => {
          setTimeout(() => setShowControls(false), 2000);
        }}
      >
        <motion.button
          onClick={togglePlay}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-14 h-14 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 shadow-xl flex items-center justify-center text-white hover:shadow-2xl transition-shadow"
          animate={
            isPlaying
              ? {
                  boxShadow: [
                    "0 0 0 0 rgba(244, 63, 94, 0.7)",
                    "0 0 0 20px rgba(244, 63, 94, 0)",
                  ],
                }
              : {}
          }
          transition={
            isPlaying
              ? {
                  duration: 1.5,
                  repeat: Infinity,
                }
              : {}
          }
        >
          {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
        </motion.button>

        {/* Tooltip */}
        <AnimatePresence>
          {showControls && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="absolute right-16 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg whitespace-nowrap"
            >
              <p
                className="text-sm text-rose-700 flex items-center gap-2"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                <Music size={16} />
                {isPlaying ? "Música tocando" : "Ativar música de fundo"}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
