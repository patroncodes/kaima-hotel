import ContactInfo from "@/components/ContactInfo";
import Map from "@/components/Map";
import SectionHero from "@/components/SectionHero";
import ScrollingBanner from "@/components/ScrollingBanner";
import Reviews from "@/components/Reviews";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us - Kaima Hotel & Resort",
  description:
    "Get in touch with Kaima Hotel & Resort. Whether you have questions about our accommodations, bookings, events, or facilities, our team is ready to assist you. Contact us today for a memorable stay.",
  keywords:
    "contact Kaima Hotel, hotel contact information, Anambra hotel contact, hotel booking inquiry, hotel location, hotel phone number, hotel email",
  openGraph: {
    title: "Contact Us - Kaima Hotel & Resort",
    description:
      "Get in touch with Kaima Hotel & Resort. Whether you have questions about our accommodations, bookings, events, or facilities, our team is ready to assist you.",
    url: "https://kaimahotel.com/contact",
    siteName: "Kaima Hotel & Resort",
    images: [
      {
        url: "/elegant-restaurant-entrance-with-dark-door-and-min.jpg",
        width: 1200,
        height: 630,
        alt: "Kaima Hotel & Resort Contact",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen space-y-8">
      <SectionHero
        title="Get in Touch"
        subtitle="We'd love to hear from you! Whether you have a question about our
          menu, reservations, private events, or anything else, our team is
          ready to assist you. Reach out using the contact information below or
          fill out the form, and we'll get back to you as soon as possible."
        backgroundImage="/elegant-restaurant-entrance-with-dark-door-and-min.jpg"
      />

      <ContactInfo />

      <Map />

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
