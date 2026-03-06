import { motion } from "motion/react";
import { Heart } from "lucide-react";

interface CountdownScreenProps {
  timeLeft: {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  };
}

export function CountdownScreen({ timeLeft }: CountdownScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-amber-50 flex items-center justify-center relative overflow-hidden">
      {/* Floating hearts background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-300/30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              scale: [1, 1.2, 1],
              rotate: [0, 360],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            <Heart size={20 + Math.random() * 30} fill="currentColor" />
          </motion.div>
        ))}
      </div>

      {/* Sparkle particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-amber-300 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center px-6 max-w-2xl"
      >
        {/* Decorative heart */}
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="flex justify-center mb-8"
        >
          <Heart size={64} className="text-rose-400 fill-rose-400" />
        </motion.div>

        {/* Romantic message */}
        <motion.h1
          className="text-4xl md:text-5xl mb-4 text-rose-900"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Meu amor, seu presente está quase pronto...
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-rose-700 mb-12"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Faltam só alguns instantes para você descobrir
        </motion.p>

        {/* Countdown timer */}
        <div className="grid grid-cols-4 gap-4 md:gap-8 mb-8">
          {[
            { value: timeLeft.days, label: "Dias" },
            { value: timeLeft.hours, label: "Horas" },
            { value: timeLeft.minutes, label: "Minutos" },
            { value: timeLeft.seconds, label: "Segundos" },
          ].map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 + index * 0.1 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 md:p-6 shadow-xl border border-rose-200"
            >
              <div
                className="text-3xl md:text-5xl font-semibold text-rose-600 mb-2"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {item.value.toString().padStart(2, "0")}
              </div>
              <div
                className="text-xs md:text-sm text-rose-400"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {item.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Target date */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="text-rose-500"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          <p className="text-2xl md:text-3xl">9 de Março de 2026</p>
          <p className="text-lg md:text-xl mt-2">Seu aniversário de 21 anos ✨</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
