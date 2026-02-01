import ReservationForm from "@/components/ReservationForm";
import SectionHero from "@/components/SectionHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Make a Reservation - Kaima Hotel & Resort",
  description:
    "We would love to have you at Kaima Hotel. Reserve a room and enjoy a luxurious and pampered stay",
  keywords:
    "hotel reservation, hotel room booking, contact Kaima Hotel, hotel contact information, Anambra hotel contact, hotel booking inquiry, hotel location, hotel phone number, hotel email",
  openGraph: {
    title: "Make a Reservation - Kaima Hotel & Resort",
    description:
      "We would love to have you at Kaima Hotel. Reserve a room and enjoy a luxurious and pampered stay",
    url: "https://kaimahotel.com/reservation",
    siteName: "Kaima Hotel & Resort",
    images: [
      {
        url: "/elegant-restaurant-entrance-with-dark-door-and-min.jpg",
        width: 1200,
        height: 630,
        alt: "Kaima Hotel & Resort Contact",
      },
    ],
    locale: "en_NG",
    type: "website",
  },
};

const ReservationPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string }>;
}) => {
  const { room } = await searchParams;

  return (
    <div className="min-h-screen w-full space-y-8">
      <SectionHero
        title="Reserve A Room"
        subtitle="We'd love to have you at our hotel! Please select a room from the list below and we'll check if it's available for the selected date"
      />

      <div className="px-4 py-7">
        <ReservationForm room={room} />
      </div>
    </div>
  );
};

export default ReservationPage;
