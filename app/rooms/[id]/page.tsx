import { Metadata } from "next";
import { notFound } from "next/navigation";

import ScrollingBanner from "@/components/ScrollingBanner";
import SectionHero from "@/components/SectionHero";
import RoomCatch from "@/components/RoomCatch";
import ImageCarousel from "@/components/ImageCarousel";
import RoomInfo from "@/components/RoomInfo";

import { rooms } from "@/constants";
import { SearchParams } from "@/types";

export async function generateMetadata({
  params,
}: SearchParams): Promise<Metadata> {
  const { id } = await params;
  const room = rooms.find((room) => room.id === id);

  if (!room) {
    return {
      title: "Room Not Found",
      description: "This room does not exist",
    };
  }

  const images = room.gallery.map((image) => ({
    url: image,
    width: 1200,
    height: 630,
    alt: `${room.title} - Kaima Hotel & Resort Rooms and Suites`,
  }));

  return {
    title: `${room.title} - Kaima Hotel & Resort`,
    description: room.description,
    keywords: room.services.join(", "),
    openGraph: {
      title: `${room.title} - Kaima Hotel & Resort`,
      description: room.description,
      url: `https://kaimahotel.com/rooms/${room.id}`,
      siteName: "Kaima Hotel & Resort",
      images,
      locale: "en_NG",
      type: "website",
    },
  };
}

const RoomDetails = async ({ params }: SearchParams) => {
  const { id } = await params;
  const room = rooms.find((room) => room.id === id);

  if (!room) notFound();

  const gallery = room.gallery.map((image) => ({
    src: image,
    alt: `kaima-hotel-${room.id}`,
  }));

  return (
    <div className="min-h-screen">
      <SectionHero title={room.title} subtitle={room.description} />

      <ImageCarousel images={gallery} />

      <RoomCatch {...room} />

      <ScrollingBanner
        texts={[
          `${room.title} · Luxury Accommodation · Kaima Hotel`,
          "Book Your Stay Today · Comfort & Style",
        ]}
      />

      <RoomInfo {...room} />
    </div>
  );
};

export default RoomDetails;
