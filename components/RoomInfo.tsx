import ReservationModal from "@/components/ReservationModal";
import { Room } from "@/types";
import Image from "next/image";

const RoomInfo = ({ ...room }: Room) => {
  return (
    <div className="flex flex-col items-center gap-6 px-6 py-12 md:flex-row">
      <Image src={room.image} alt={room.title} width={700} height={700} />

      <div className="body-1 max-w-2xl space-y-6 rounded-lg">
        <div className="max-w-lg space-y-4">
          <p className="text-primary-secondary">Services</p>
          <ul className="flex w-full flex-wrap gap-6">
            {room.services.map((service, index) => (
              <li key={index} className="flex items-center font-bold">
                <span className="text-primary-secondary mr-2">✓</span>
                {service}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-primary-secondary">Price</p>
            <p className="font-bold">${room.price}</p>
          </div>
          <div>
            <p className="text-primary-secondary">Size</p>
            <p className="font-bold">{room.size} sq m</p>
          </div>
          <div>
            <p className="text-primary-secondary">Capacity</p>
            <p className="font-bold">{room.capacity}</p>
          </div>
          <div>
            <p className="text-primary-secondary">Bed</p>
            <p className="font-bold">{room.bed}</p>
          </div>
        </div>

        <ReservationModal className="primary-btn" room={room.id} />
      </div>
    </div>
  );
};
export default RoomInfo;
