import { reviews } from "@/constants";
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";

const Reviews = () => {
  return (
    <div className="flex-center container mx-auto flex-col gap-6 px-4 py-16">
      <h2 className="max-w-lg text-center">
        Hear what our{" "}
        <span className="text-primary-secondary">Honored Guests</span> have to
        say
      </h2>

      <InfiniteMovingCards items={reviews} speed="slow" className="dark" />
    </div>
  );
};

export default Reviews;
