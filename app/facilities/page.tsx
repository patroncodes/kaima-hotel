import SectionHero from "@/components/SectionHero";
import ScrollingBanner from "@/components/ScrollingBanner";
import FacilityCard from "@/components/FacilityCard";
import type { Metadata } from "next";
import { facilities } from "@/constants";

export const metadata: Metadata = {
  title: "Facilities - Kaima Hotel & Resort",
  description:
    "Discover our world-class facilities at Kaima Hotel & Resort. From our luxurious swimming pool to our state-of-the-art fitness center, spa, and fine dining restaurant.",
  keywords:
    "hotel facilities, Kaima Hotel amenities, luxury hotel facilities, swimming pool, spa, fitness center, fine dining, Anambra resort",
  openGraph: {
    title: "Facilities - Kaima Hotel & Resort",
    description:
      "Discover our world-class facilities at Kaima Hotel & Resort. From our luxurious swimming pool to our state-of-the-art fitness center, spa, and fine dining restaurant.",
    url: "https://kaimahotel.com/facilities",
    siteName: "Kaima Hotel & Resort",
    images: [
      {
        url: "/elegant-restaurant-interior-detail-brass-door-hand.jpg",
        width: 1200,
        height: 630,
        alt: "Kaima Hotel & Resort Facilities",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

const FacilitiesPage = () => {
  return (
    <div className="h-full">
      <SectionHero
        title="Facilites"
        subtitle="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid aperiam dignissimos dolore, expedita odit
        quae quaerat quas quasi totam voluptatum! Beatae dolorum eveniet ipsum laboriosam molestiae neque numquam
        temporibus, voluptates."
      />

      <ScrollingBanner
        texts={[
          "Kaima · Luxury · Hospitality · Hotel · Luxury · Kaima · Luxury · Hospitality",
          "Kaima · Comfort & Style · Security · Relaxing · Affordable · Comfort & Style · Security",
        ]}
      />

      <div className="container mx-auto px-4 py-16">
        <h2 className="mb-12 text-center">Our Facilities</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {facilities.map((facility, index) => (
            <FacilityCard key={index} {...facility} />
          ))}
        </div>
      </div>
    </div>
  );
};
export default FacilitiesPage;
