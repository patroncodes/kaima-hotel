import Image from "next/image";
import { Room } from "@/types";

const RoomCatch = ({ image, title, catch: catchPhrase, gallery }: Room) => (
  <div className="relative flex h-screen w-full items-center justify-center">
    <div className="relative w-full">
      <div className="absolute -bottom-24 left-[80%] h-48 w-36 -translate-x-[80%] md:-top-6 md:left-12 md:-translate-x-0">
        <Image
          src={image}
          alt={title}
          width={200}
          height={200}
          className="h-full w-full rounded-3xl opacity-80"
        />
      </div>

      <div className="mx-auto mb-36 max-w-sm text-center text-3xl leading-relaxed font-bold tracking-wide text-white italic md:mb-0 md:max-w-2xl md:text-6xl">
        {catchPhrase || ""}
      </div>

      <div className="absolute right-[40%] -bottom-20 h-48 w-36 -translate-x-[40%] md:right-12 md:-bottom-6 md:-translate-x-0">
        <Image
          src={gallery[1]}
          alt={title}
          width={200}
          height={200}
          className="h-full w-full rounded-3xl opacity-80"
        />
      </div>
    </div>
  </div>
);

export default RoomCatch;
