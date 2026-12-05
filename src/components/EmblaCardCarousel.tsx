import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Camera, ChevronLeft, ChevronRight } from "lucide-react";
import type { Images } from "@/types";

export default function CardCarousel({
  images,
}: {
  images: Partial<Images>[];
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    emblaApi.on("select", onSelect);
    onSelect();

    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <figure className="group relative">
      {/* Carousel viewport locked to 16:9 */}
      <div
        className="aspect-video w-full overflow-hidden bg-zinc-100"
        ref={emblaRef}
      >
        <div className="flex h-full">
          {images.map((img, index) => (
            <div
              key={img.id ?? index}
              className="flex h-full min-w-0 flex-[0_0_100%] items-center justify-center"
            >
              <img
                src={img.imageUrl}
                alt={`propertyImage-${img.id ?? index}`}
                loading={index === 0 ? "eager" : "lazy"}
                className="h-full w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Arrow left */}
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          emblaApi?.scrollPrev();
        }}
        aria-label="Scroll to previous image"
        className="bg-background absolute top-1/2 left-2 z-10 flex size-8 -translate-y-1/2 items-center justify-center rounded-full opacity-0 transition-opacity duration-150 group-hover:opacity-100"
      >
        <ChevronLeft className="size-4" />
      </button>

      {/* Arrow right */}
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          emblaApi?.scrollNext();
        }}
        aria-label="Scroll to next image"
        className="bg-background absolute top-1/2 right-2 z-10 flex size-8 -translate-y-1/2 items-center justify-center rounded-full opacity-0 transition-opacity duration-150 group-hover:opacity-100"
      >
        <ChevronRight className="size-4" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1">
        {images.map((_, index) => (
          <button
            type="button"
            key={index}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              emblaApi?.scrollTo(index);
            }}
            aria-label={`Scroll to image ${index + 1}`}
            className={`h-2 w-2 rounded-full transition ${
              index === selectedIndex ? "bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>

      {/* Photo counter */}
      <div className="bg-background absolute right-2 bottom-2 flex items-center justify-center gap-1 rounded-full px-2 py-1 text-xs">
        <Camera className="size-4" />
        {images.length}
      </div>
    </figure>
  );
}
