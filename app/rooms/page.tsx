import type { Metadata } from "next";

import RoomCard from "@/components/RoomCard";
import ScrollingBanner from "@/components/ScrollingBanner";
import SectionHero from "@/components/SectionHero";

import { rooms } from "@/constants";

export const metadata: Metadata = {
  title: "Rooms & Suites - Kaima Hotel & Resort",
  description:
    "Experience luxury and comfort in our carefully designed rooms and suites at Kaima Hotel & Resort. From deluxe rooms to executive suites, we offer accommodations for every preference.",
  keywords:
    "hotel rooms, luxury suites, Kaima Hotel rooms, Anambra accommodation, deluxe rooms, executive suites, hotel booking, comfortable stay",
  openGraph: {
    title: "Rooms & Suites - Kaima Hotel & Resort",
    description:
      "Experience luxury and comfort in our carefully designed rooms and suites at Kaima Hotel & Resort. From deluxe rooms to executive suites, we offer accommodations for every preference.",
    url: "https://kaimahotel.com/rooms",
    siteName: "Kaima Hotel & Resort",
    images: [
      {
        url: "/luxury-restaurant-interior-warm-lighting-elegant-t.jpg",
        width: 1200,
        height: 630,
        alt: "Kaima Hotel & Resort Rooms and Suites",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RoomsPage() {
  return (
    <div className="min-h-screen">
      <SectionHero
        title="Rooms and Suites"
        subtitle="Experience luxury and comfort in our carefully designed rooms and
          suites"
        backgroundImage="/luxury-restaurant-interior-warm-lighting-elegant-t.jpg"
      />

      <ScrollingBanner
        texts={[
          "Luxury · Comfort & Style · Security",
          "Kaima Hotel · Book Your Stay Today · Luxury & Comfort",
        ]}
        animate={false}
      />

      <div className="container mx-auto px-4 py-16">
        <h2 className="mb-12 text-center">Our Accommodations</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {rooms.map((room, index) => (
            <RoomCard key={index} {...room} />
          ))}
        </div>
      </div>
    </div>
  );
}
