import Image from "next/image";
import { Facility } from "@/types";

const FacilityCard = ({ title, description, image, features }: Facility) => {
  return (
    <div className="bg-primary-main shadow-primary-secondary flex w-full max-w-[37rem] flex-col rounded-lg p-1 shadow-xs">
      <div className="relative h-64 w-full">
        <Image
          src={image}
          alt={title}
          fill
          className="rounded-lg object-cover"
        />
      </div>
      <div className="body-1 flex flex-col p-6 !text-base">
        <h3 className="text-primary-secondary mb-2 text-2xl font-semibold">
          {title}
        </h3>
        <p className="mb-4">{description}</p>
        <div className="mt-4">
          <p className="mb-2 font-medium">Features:</p>
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center">
                <span className="mr-2 text-amber-500">•</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default FacilityCard;
