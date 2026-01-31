import ImageCarousel from "@/components/ImageCarousel";
import Story from "@/components/Story";
import SectionHero from "@/components/SectionHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us - Kaima Hotel & Resort",
  description:
    "Located along New Oba-Nnewi Road behind NNPC Filling Station, Kaima Hotel & Resort is a premier hospitality destination in Anambra, Nigeria. Combining exceptional guest service, stylish accommodations, and modern amenities.",
  keywords:
    "Kaima Hotel, about us, hotel history, Anambra hotel, luxury accommodation, hotel philosophy, hotel story, Nigerian hospitality",
  openGraph: {
    title: "About Us - Kaima Hotel & Resort",
    description:
      "Located along New Oba-Nnewi Road behind NNPC Filling Station, Kaima Hotel & Resort is a premier hospitality destination in Anambra, Nigeria. Combining exceptional guest service, stylish accommodations, and modern amenities.",
    url: "https://kaimahotel.com/about",
    siteName: "Kaima Hotel & Resort",
    images: [
      {
        url: "/about-elegant-dining-room.jpg",
        width: 1200,
        height: 630,
        alt: "Kaima Hotel & Resort Interior",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

const images = [
  {
    src: "/about-restaurant-interior-modern-sculptural-design.jpg",
    alt: "Restaurant interior with modern sculptural design",
  },
  {
    src: "/about-chef-preparing-dish.jpg",
    alt: "Chef preparing a dish",
  },
  {
    src: "/about-elegant-dining-room.jpg",
    alt: "Elegant dining room",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen space-y-7">
      <SectionHero
        title={
          <>
            <span className="italic">Where Comfort Meets </span>
            <span className="text-primary-secondary italic">Elegance</span>
          </>
        }
        subtitle="Combining exceptional guest service, stylish accommodations,
          and modern amenities, we offer travelers and locals alike a restful
          stay, memorable events, and unmatched convenience"
      />

      <ImageCarousel images={images} />

      <Story />
    </div>
  );
}
