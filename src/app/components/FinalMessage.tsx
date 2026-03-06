import { motion } from "motion/react";
import { Heart, Sparkles } from "lucide-react";

export function FinalMessage() {
  return (
    <section className="py-16 md:py-24 px-6 bg-gradient-to-b from-amber-50 via-rose-50 to-pink-100 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-amber-300/20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [0, 1, 0],
              rotate: [0, 180, 360],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            <Sparkles size={20 + Math.random() * 20} />
          </motion.div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          {/* Letter paper effect */}
          <div className="bg-gradient-to-br from-white to-rose-50 rounded-3xl shadow-2xl p-8 md:p-12 border-4 border-amber-200 relative">
            {/* Decorative corners */}
            <div className="absolute top-4 left-4">
              <Heart size={24} className="text-rose-300 fill-rose-300" />
            </div>
            <div className="absolute top-4 right-4">
              <Heart size={24} className="text-rose-300 fill-rose-300" />
            </div>
            <div className="absolute bottom-4 left-4">
              <Heart size={24} className="text-rose-300 fill-rose-300" />
            </div>
            <div className="absolute bottom-4 right-4">
              <Heart size={24} className="text-rose-300 fill-rose-300" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-8"
            >
              <h2
                className="text-5xl md:text-6xl text-rose-900 mb-2"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Para Você, Meu Amor
              </h2>
              <div className="flex justify-center gap-2 mt-4">
                <Heart size={20} className="text-rose-400 fill-rose-400" />
                <Heart size={20} className="text-rose-400 fill-rose-400" />
                <Heart size={20} className="text-rose-400 fill-rose-400" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 1 }}
              viewport={{ once: true }}
              className="space-y-6 text-rose-800 leading-relaxed"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              <p className="text-lg md:text-xl text-center md:text-left">
                Meu amor,
              </p>

              <p className="text-lg md:text-xl text-center md:text-left">
                Hoje você completa 21 anos, e eu não poderia deixar essa data passar sem te fazer
                algo especial. Criei este espaço digital para celebrar você, nosso amor e todos os
                momentos maravilhosos que vivemos juntos.
              </p>

              <p className="text-lg md:text-xl text-center md:text-left">
                Cada foto aqui representa uma memória que guardo no coração. Cada música é uma
                melodia que me faz pensar em você. E estas palavras são apenas um pequeno reflexo
                de tudo que sinto.
              </p>

              <p className="text-lg md:text-xl text-center md:text-left">
                Você ilumina meus dias com seu sorriso, me inspira com sua força e me completa de
                um jeito que nem consigo explicar. Ter você ao meu lado é o melhor presente que a
                vida poderia me dar.
              </p>

              <p className="text-lg md:text-xl text-center md:text-left">
                Neste novo ciclo, eu desejo que você realize todos os seus sonhos, que seja sempre
                essa pessoa incrível que você é, e que a gente continue construindo nossa história
                juntos, cheios de amor, risadas e cumplicidade.
              </p>

              <p className="text-lg md:text-xl text-center md:text-left">
                Feliz aniversário, meu amor! Que seus 21 anos sejam tão lindos e especiais quanto
                você é para mim.
              </p>

              <motion.p
                className="text-2xl md:text-3xl text-center pt-8"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Te amo mais do que tudo ❤️
              </motion.p>

              <p className="text-lg md:text-xl text-center italic text-rose-600">
                Com todo o meu amor,
                <br />
                Gemas
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Final decorative element */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Heart size={48} className="text-rose-500 fill-rose-500 mx-auto" />
          </motion.div>
          <p
            className="text-rose-600 mt-4 text-sm"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Criado com amor em 2026
          </p>
        </motion.div>
      </div>
    </section>
  );
}
