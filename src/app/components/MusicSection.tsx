import { motion } from "motion/react";
import { Music } from "lucide-react";

// Organizado por artista (A–Z)
// Belchior
// Bon Jovi
// Imagine Dragons
// Malta (x2)
// Queen (x2)
// Racionais MC's
// Taylor Swift
const spotifyTracks = [
  "1ygvOXnfySZbda3LCu1QK6", // Tudo outra vez – Belchior
  "0rmGAIH9LNJewFw7nKzZnc", // You Give Love A Bad Name – Bon Jovi
  "0pqnGHJpmpxLKifKRmU6WP", // Believer – Imagine Dragons
  "0T1g44eL3Q9nyzdkQ7ZD0A", // Cala a Tua Boca Na Minha – Malta
  "7z6hfQDZRi8h811eHDmxLZ", // Diz Pra Mim – Malta
  "4JO4B5UbDaBMX3uKOkWq3T", // Love Of My Life – Queen
  "3z8h0TU7ReDPLIbEnYhWZb", // Bohemian Rhapsody – Queen
  "7wglwZzZoWUr8sOECwpu6L", // Diário de um Detento – Racionais MC's
  "4y5bvROuBDPr5fuwXbIBZR", // Paper Rings – Taylor Swift
];

export function MusicSection() {
  return (
    <section className="py-16 md:py-24 px-6 bg-gradient-to-b from-pink-50 to-amber-50 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-rose-200"
            style={{
              left: `${(i * 11) % 100}%`,
              top: `${(i * 17) % 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: 4 + (i % 3),
              repeat: Infinity,
              delay: i * 0.3,
            }}
          >
            <Music size={20 + (i % 3) * 10} />
          </motion.div>
        ))}
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex justify-center mb-6"
          >
            <Music size={48} className="text-rose-500" />
          </motion.div>

          <h2
            className="text-4xl md:text-5xl text-rose-900 mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Nossa Trilha Sonora
          </h2>
          <p
            className="text-lg text-rose-600"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            As músicas que combinam com você, com a gente e com esse momento
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {spotifyTracks.map((trackId, index) => (
            <motion.div
              key={trackId}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden shadow-lg"
            >
              <iframe
                src={`https://open.spotify.com/embed/track/${trackId}?utm_source=generator&theme=0`}
                width="100%"
                height="152"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                style={{ borderRadius: "16px" }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
