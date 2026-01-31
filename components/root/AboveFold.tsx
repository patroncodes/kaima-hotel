import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const AboveFold = () => {
  return (
    <section className="container mx-auto px-6 py-16 md:px-12">
      <div className="mx-auto max-w-7xl space-y-16">
        <div className="grid items-center gap-12 text-balance md:grid-cols-2">
          <div className="group relative h-full overflow-hidden rounded-lg bg-white/5 transition-all hover:bg-white/10">
            <Image
              src="/elegant-restaurant-interior-detail-brass-door-hand.jpg"
              alt="Luxury Hotel Interior"
              width={800}
              height={600}
              className="w-full rounded-lg object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>

          <div className="space-y-6">
            <h2>
              Experience{" "}
              <span className="text-primary-secondary">
                Unparalleled Luxury
              </span>{" "}
              in the Heart of Anambra
            </h2>

            <p className="body-1">
              Kaima Hotel combines elegant design with exceptional service to
              create a truly memorable stay. Our luxurious accommodations offer
              the perfect blend of comfort and sophistication for both business
              and leisure travelers.
            </p>
            <Link href="/rooms">
              <Button variant="link" className="primary-btn">
                Explore Our Rooms
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid items-center gap-12 text-balance md:grid-cols-2">
          <div className="group relative h-full overflow-hidden rounded-lg bg-white/5 transition-all hover:bg-white/10 md:order-2">
            <Image
              src="/luxury-restaurant-interior-warm-lighting-elegant-t.jpg"
              alt="Luxury Hotel Amenities"
              width={800}
              height={600}
              className="w-full rounded-lg object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>

          <div className="space-y-6 md:order-1">
            <h2>
              <span className="text-[#c9a55a]">World-Class</span> Amenities &
              Services
            </h2>
            <p className="body-1">
              Indulge in our premium facilities including fine dining
              restaurants, spa services, and state-of-the-art fitness center.
              Every detail has been carefully considered to ensure your stay
              exceeds expectations.
            </p>
            <Link href="/facilities">
              <Button variant="link" className="primary-btn">
                View All Facilities
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
export default AboveFold;
