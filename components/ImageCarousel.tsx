"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const ImageCarousel = ({
  images,
}: {
  images: { alt?: string; src: string }[];
}) => {
  const [currentImage, setCurrentImage] = useState(0);

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const interval = setInterval(() => nextImage(), 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative z-50">
      <div className="relative h-[100svh] max-h-screen w-full overflow-hidden rounded-md md:rounded-xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImage}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={images[currentImage].src}
              alt={images[currentImage]?.alt || "kaima-hotel"}
              fill
              sizes="100vw"
              className="object-cover"
              priority={currentImage === 0}
            />

            {/*<div className="absolute inset-0 bg-black/30" />*/}
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <button
          onClick={prevImage}
          className="absolute top-1/2 left-4 -translate-y-1/2 text-white/80 transition-colors hover:text-white"
          aria-label="Previous image"
        >
          <ChevronLeft className="h-8 w-8" />
        </button>
        <button
          onClick={nextImage}
          className="absolute top-1/2 right-4 -translate-y-1/2 text-white/80 transition-colors hover:text-white"
          aria-label="Next image"
        >
          <ChevronRight className="h-8 w-8" />
        </button>
      </div>
    </section>
  );
};
export default ImageCarousel;
