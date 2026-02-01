import Image from "next/image";
import ReservationModal from "@/components/ReservationModal";

const Hero = () => {
  return (
    <section className="relative flex h-screen items-center">
      <div className="absolute inset-0 md:relative md:h-full md:w-[58%]">
        <Image
          src="/elegant-restaurant-entrance-with-dark-door-and-min.jpg"
          alt="Restaurant entrance"
          width={600}
          height={600}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20" />
        <div className="absolute top-0 right-0 hidden h-full w-14 bg-white/20 blur-xs md:flex" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:w-[42%] md:px-12">
        <div className="ml-auto max-w-2xl text-white">
          <h1 className="mb-8 font-serif text-5xl text-balance md:text-7xl">
            Kaima
            <span className="mt-2 block max-w-sm font-light tracking-[0.2em] text-[#c9a55a]">
              Hotel & Resort
            </span>
          </h1>
          <p className="mb-8 max-w-sm text-lg leading-relaxed font-light">
            Two-Michelin-starred chef Soenil Bahadoer welcomes you to his
            culinary jewel inside 14th-century Kasteel Geemert.
          </p>

          <ReservationModal
            showIcon
            iconPosition="left"
            className="bg-primary-secondary hover:bg-primary-secondary gap-2 px-8 text-base font-light tracking-wide text-white"
          />
        </div>
      </div>
    </section>
  );
};
export default Hero;
