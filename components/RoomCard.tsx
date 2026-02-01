import Image from "next/image";
import Link from "next/link";
import { Room } from "@/types";

const RoomCard = ({ id, title, description, price, image }: Room) => {
  return (
    <div className="flex flex-col gap-6 rounded-lg bg-white/5 p-6 md:flex-row">
      <div className="relative h-64 w-full md:w-1/3">
        <Image
          src={image}
          alt={title}
          fill
          className="rounded-lg object-cover"
        />
      </div>
      <div className="flex w-full flex-col justify-between md:w-2/3">
        <div>
          <h3 className="text-primary-secondary mb-2 text-2xl font-semibold">
            {title}
          </h3>
          <p className="body-1 mb-4">{description}</p>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-neutral-400">${price}</span>
          <Link href={`/rooms/${id}`}>
            <button className="primary-btn">View Details</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RoomCard;
