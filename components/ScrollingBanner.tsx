import { cn } from "@/lib/utils";

const ScrollingBanner = ({
  texts,
  animate = true,
}: {
  texts: string[];
  animate?: boolean;
}) => {
  return (
    <section className="overflow-hidden py-12">
      <div className="flex whitespace-nowrap">
        <div
          className={cn("flex flex-col gap-12", animate && "animate-marquee")}
        >
          {texts.map((text, index) => (
            <span
              key={`original-${index}`}
              className="text-primary-secondary/30 px-8 font-serif text-6xl md:text-8xl"
              style={{
                marginLeft: `${index * 2}rem`,
              }}
            >
              {text} ·
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
export default ScrollingBanner;
