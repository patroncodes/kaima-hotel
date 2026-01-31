import React, { ReactNode } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface SectionHeroProps {
  title: string | ReactNode;
  subtitle: string;
  className?: string;
  backgroundImage?: string;
}

const SectionHero = ({
  title,
  subtitle,
  className,
  backgroundImage,
}: SectionHeroProps) => {
  return (
    <section
      className={cn(
        "flex-center relative h-screen w-full px-6 md:px-12",
        className,
      )}
    >
      {backgroundImage && (
        <div className="absolute inset-0">
          <Image
            src={backgroundImage}
            alt="kaima-hotel"
            width={600}
            height={600}
            className="h-full w-full object-cover opacity-35"
          />
        </div>
      )}

      <div className="z-10 max-w-4xl text-center text-white">
        <h1 className="mb-8 font-serif text-5xl font-bold text-white md:text-7xl">
          {title}
        </h1>
        <p className="mx-auto max-w-2xl text-base leading-relaxed font-light md:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
};
export default SectionHero;
