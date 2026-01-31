import Hero from "@/components/root/Hero";
import ScrollingBanner from "@/components/ScrollingBanner";
import AboveFold from "@/components/root/AboveFold";
import Reviews from "@/components/Reviews";
import CurvyLineEffect from "@/components/CurvyLineEffect";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home - Kaima Hotel & Resort",
  description: "Experience unparalleled luxury at Kaima Hotel & Resort. Our elegant accommodations and exceptional service create a truly memorable stay in the heart of Anambra.",
  keywords: "luxury hotel, Kaima Hotel, resort, Anambra, accommodation, luxury stay, hotel rooms",
  openGraph: {
    title: "Kaima Hotel & Resort - Luxury Accommodations in Anambra",
    description: "Experience unparalleled luxury at Kaima Hotel & Resort. Our elegant accommodations and exceptional service create a truly memorable stay.",
    url: "https://kaimahotel.com",
    siteName: "Kaima Hotel & Resort",
    images: [
      {
        url: "/elegant-restaurant-interior-detail-brass-door-hand.jpg",
        width: 1200,
        height: 630,
        alt: "Kaima Hotel & Resort Luxury Interior",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />

      <ScrollingBanner
        texts={[
          "Kaima Hotel & Resort· Luxury · Comfort · Security",
          "Luxury · Comfort & Style · Security · Kaima Hotel & Resort",
        ]}
      />

      <AboveFold />

      <ScrollingBanner
        texts={[
          "Guest Experiences · Testimonials · Reviews",
          "What Our Guests Say · Kaima Hotel & Resort",
        ]}
      />

      <Reviews />
    </div>
  );
}
