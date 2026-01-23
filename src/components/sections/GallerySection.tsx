"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface GalleryItem {
  id: number;
  title: string;
  image: string;
}

// Placeholder images - will be replaced with actual gallery images
const galleryItems: GalleryItem[] = [
  { id: 1, title: "Eventos Corporativos", image: "/images/gallery/01.jpg" },
  { id: 2, title: "Viagens de Incentivo", image: "/images/gallery/02.jpg" },
  { id: 3, title: "Congressos", image: "/images/gallery/03.jpg" },
  { id: 4, title: "Team Building", image: "/images/gallery/04.jpg" },
  { id: 5, title: "Lançamentos", image: "/images/gallery/05.jpg" },
  { id: 6, title: "Convenções", image: "/images/gallery/06.jpg" },
  { id: 7, title: "Workshops", image: "/images/gallery/07.jpg" },
  { id: 8, title: "Feiras", image: "/images/gallery/08.jpg" },
  { id: 9, title: "Confraternizações", image: "/images/gallery/09.jpg" },
];

/**
 * Gallery Section - Galeria de Imagens
 *
 * Comentário Figma:
 * - "Cada linha de 3 imagens vem caindo da esquerda pra direita em efeito cascata."
 * - "Só contém títulos nas imagens ao passar o mouse o texto sobe"
 * - "e escurece a imagem pra ter legibilidade dos textos"
 *
 * Especificações:
 * - Tamanho: 1440x960px
 * - Grid 3 colunas (480px cada)
 */
export function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  // Calculate delay for cascade effect (row * baseDelay + col * colDelay)
  const getDelay = (index: number) => {
    const row = Math.floor(index / 3);
    const col = index % 3;
    return row * 0.3 + col * 0.1;
  };

  return (
    <section
      ref={sectionRef}
      className={cn(
        "relative py-20 lg:py-32",
        "bg-neutral-white"
      )}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className={cn(
              "inline-block text-caption uppercase tracking-[0.3em]",
              "text-primary-purple font-medium mb-6"
            )}
          >
            G A L E R I A
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={cn(
              "text-h2 lg:text-h1 font-semibold",
              "text-neutral-gray-900"
            )}
          >
            Nossos Eventos
          </motion.h2>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: -50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: getDelay(index),
                ease: "easeOut",
              }}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl cursor-pointer"
            >
              {/* Image placeholder (will be replaced with actual images) */}
              <div
                className={cn(
                  "absolute inset-0",
                  "bg-gradient-to-br",
                  index % 3 === 0 && "from-primary-purple/40 to-primary-cyan/40",
                  index % 3 === 1 && "from-primary-cyan/40 to-primary-purple/40",
                  index % 3 === 2 && "from-neutral-gray-400 to-neutral-gray-600"
                )}
              />

              {/* Actual image would go here */}
              {/* <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              /> */}

              {/* Hover Overlay - "escurece a imagem" */}
              <motion.div
                className="absolute inset-0 bg-neutral-dark/0 group-hover:bg-neutral-dark/60 transition-colors duration-300"
              />

              {/* Title - "o texto sobe" on hover */}
              <div className="absolute inset-0 flex items-end p-6">
                <motion.h3
                  className={cn(
                    "text-h3 font-semibold text-neutral-white",
                    "translate-y-full opacity-0",
                    "group-hover:translate-y-0 group-hover:opacity-100",
                    "transition-all duration-300"
                  )}
                >
                  {item.title}
                </motion.h3>
              </div>

              {/* Number indicator */}
              <span
                className={cn(
                  "absolute top-4 right-4",
                  "text-caption font-medium text-neutral-white/50",
                  "opacity-0 group-hover:opacity-100",
                  "transition-opacity duration-300"
                )}
              >
                {String(item.id).padStart(2, "0")}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
