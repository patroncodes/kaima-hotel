import Image from "next/image";
import { galleryImages } from "@/constants";

const GalleryGrid = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="flex flex-col gap-16">
        {galleryImages.map((category) => (
          <GalleryCategory key={category.id} {...category} />
        ))}
      </div>
    </div>
  );
};

export default GalleryGrid;

const GalleryCategory = ({
  title,
  images,
}: {
  title: string;
  images: { src: string; alt: string }[];
}) => {
  return (
    <div className="flex flex-col">
      <h3 className="mb-2 text-2xl font-semibold">{title}</h3>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {images.map((image, index) => (
          <div
            key={index}
            className="group relative h-64 overflow-hidden rounded-lg bg-white/5 transition-all hover:bg-white/10"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute right-0 bottom-0 left-0 bg-black/60 p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <p className="text-white">{image.alt}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
