import { motion } from "motion/react";
import { Heart, Sparkles } from "lucide-react";

interface UnlockTransitionProps {
  onComplete: () => void;
}

export function UnlockTransition({ onComplete }: UnlockTransitionProps) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 2, delay: 3 }}
      onAnimationComplete={onComplete}
      className="fixed inset-0 z-50 bg-gradient-to-br from-pink-100 via-rose-100 to-amber-100 flex items-center justify-center"
    >
      <div className="text-center">
        {/* Burst of hearts */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-rose-400"
            style={{
              left: "50%",
              top: "50%",
            }}
            initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
            animate={{
              scale: [0, 1, 1],
              x: Math.cos((i / 20) * Math.PI * 2) * 300,
              y: Math.sin((i / 20) * Math.PI * 2) * 300,
              opacity: [1, 1, 0],
            }}
            transition={{
              duration: 2,
              ease: "easeOut",
            }}
          >
            <Heart size={32} fill="currentColor" />
          </motion.div>
        ))}

        {/* Sparkles burst */}
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={`sparkle-${i}`}
            className="absolute text-amber-400"
            style={{
              left: "50%",
              top: "50%",
            }}
            initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
            animate={{
              scale: [0, 1, 0],
              x: Math.cos((i / 30) * Math.PI * 2) * (200 + Math.random() * 200),
              y: Math.sin((i / 30) * Math.PI * 2) * (200 + Math.random() * 200),
              opacity: [1, 1, 0],
            }}
            transition={{
              duration: 2.5,
              ease: "easeOut",
              delay: Math.random() * 0.5,
            }}
          >
            <Sparkles size={24} />
          </motion.div>
        ))}

        {/* Central message */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1.2, 1], opacity: [0, 1, 1] }}
          transition={{ duration: 1 }}
        >
          <Heart size={120} className="text-rose-500 fill-rose-500 mb-8" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-5xl md:text-6xl text-rose-900 mb-4"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Feliz Aniversário!
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="text-2xl md:text-3xl text-rose-600"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          Seu presente está pronto ✨
        </motion.p>
      </div>
    </motion.div>
  );
}
