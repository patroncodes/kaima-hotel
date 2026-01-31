import SectionHero from "@/components/SectionHero";
import ScrollingBanner from "@/components/ScrollingBanner";
import GalleryGrid from "@/components/GalleryGrid";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery - Kaima Hotel & Resort",
  description: "Explore our beautiful hotel through our carefully curated gallery of images. From elegant rooms to stunning amenities, get a glimpse of the luxury and comfort that awaits you.",
  keywords: "hotel gallery, Kaima Hotel photos, luxury hotel images, Anambra resort gallery, hotel rooms pictures, amenities gallery",
  openGraph: {
    title: "Gallery - Kaima Hotel & Resort",
    description: "Explore our beautiful hotel through our carefully curated gallery of images. From elegant rooms to stunning amenities, get a glimpse of the luxury and comfort that awaits you.",
    url: "https://kaimahotel.com/gallery",
    siteName: "Kaima Hotel & Resort",
    images: [
      {
        url: "/about-elegant-dining-room.jpg",
        width: 1200,
        height: 630,
        alt: "Kaima Hotel & Resort Gallery",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

const GalleryPage = () => {
  return (
    <div className="h-full">
      <SectionHero
        title="Gallery"
        subtitle="Explore our beautiful hotel through our carefully curated gallery of images. From elegant rooms to stunning amenities, get a glimpse of the luxury and comfort that awaits you."
      />

      <ScrollingBanner
        texts={[
          "Kaima · Hotel · Resort · Kaima",
          "Luxury · Comfort & Style · Security",
        ]}
      />

      <GalleryGrid />
    </div>
  );
};

export default GalleryPage;
