import Link from "next/link";

const NotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <div className="py-12 text-6xl">
          <span>4</span>
          <span className="text-primary-secondary pt-4 text-[80px]">0</span>
          <span>4</span>
        </div>
        <h1 className="mb-4 text-4xl font-bold">Room Not Found</h1>
        <p className="mb-8">
          We couldn&apos;t find the room you&apos;re looking for
        </p>
        <Link
          href="/rooms"
          className="bg-primary-secondary hover:bg-primary-secondary/70 rounded-md px-6 py-2 text-black transition-colors"
        >
          Back to Rooms
        </Link>
      </div>
    </div>
  );
};
export default NotFound;
