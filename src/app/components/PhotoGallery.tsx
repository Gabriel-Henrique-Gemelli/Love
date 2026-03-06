import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

import photo1 from "../../Assets/20211220_135500.jpg";
import photo2 from "../../Assets/20220112_090642.jpg";
import photo3 from "../../Assets/20220130_125605.jpg";
import photo4 from "../../Assets/20240901_211844.jpg";
import photo5 from "../../Assets/IMG_20251109_163713.jpg";
import photo6 from "../../Assets/IMG_20251115_124024.jpg";
import photo7 from "../../Assets/IMG_20251115_124041.jpg";
import photo8 from "../../Assets/IMG_20251115_222520.jpg";
import photo9 from "../../Assets/IMG_20251206_190956.jpg";
import photo10 from "../../Assets/IMG_20250511_164950.jpg";
import photo11 from "../../Assets/IMG_20260215_183519.jpg";
import photo12 from "../../Assets/IMG_20260301_003336.jpg";

interface Photo {
  url: string;
  caption: string;
}

const photos: Photo[] = [
  { url: photo1, caption: "Nosso começo" },
  { url: photo2, caption: "Cada momento ao seu lado" },
  { url: photo3, caption: "Minha pessoa favorita" },
  { url: photo4, caption: "Memórias que guardo no coração" },
  { url: photo5, caption: "Você me faz sorrir" },
  { url: photo6, caption: "De mãos dadas para sempre" },
  { url: photo7, caption: "Nosso momento especial" },
  { url: photo8, caption: "Suas risadas iluminam meus dias" },
  { url: photo9, caption: "Onde me sinto em casa: nos seus braços" },
  { url: photo10, caption: "Nosso refúgio" },
  { url: photo11, caption: "Te amo mais a cada dia" },
  { url: photo12, caption: "Para sempre e sempre" },
];

const hoverRotations = [-2, 1.5, -1, 2, -1.5, 1, -2, 1.5, -1, 2, -1.5, 1];

export function PhotoGallery() {
  return (
    <section className="py-16 md:py-24 px-6 bg-gradient-to-b from-rose-50 to-pink-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2
            className="text-4xl md:text-5xl text-rose-900 mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Nossos Momentos Especiais
          </h2>
          <p
            className="text-lg text-rose-600"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Cada foto conta uma história de amor
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {photos.map((photo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, rotate: hoverRotations[index] }}
              className="cursor-pointer"
              style={{ willChange: "transform" }}
            >
              {/* Polaroid style */}
              <div className="bg-white p-4 shadow-xl rounded-lg">
                <div className="aspect-square overflow-hidden rounded-md mb-4">
                  <ImageWithFallback
                    src={photo.url}
                    alt={photo.caption}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p
                  className="text-center text-rose-700 text-sm"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {photo.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
