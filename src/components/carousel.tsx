"use client";

import { useState } from "react";

type CarouselItem = {
  id: number;
  image: string;
  title?: string;
};

type Props = {
  items: CarouselItem[];
};


export default function Carousel({ items }: Props) {
  const [index, setIndex] = useState(0);

  const prev = () => {
    setIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const next = () => {
    setIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative w-full mx-auto overflow-hidden  shadow-lg">
      {/* Image */}
      <img
        src={items[index].image}
        alt={items[index].title || "carousel"}
        className="w-full h-128 object-cover transition-all duration-500"
      />

      {/* Title */}
      {items[index].title && (
        <div className="absolute bottom-0 bg-black/50 text-white w-full p-3 text-center">
          {items[index].title}
        </div>
      )}

      {/* Buttons */}
      <button
        onClick={prev}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/70 px-3 py-1 rounded-full font-semibold"
      >
        {`<`}
      </button>

      <button
        onClick={next}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/70 px-3 py-1 rounded-full font-semibold"
      >
       {`>`}
      </button>

      {/* Dots */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
        {items.map((_, i) => (
          <div
            key={i}
            className={`h-2 w-2 rounded-full ${
              i === index ? "bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}