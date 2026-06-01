"use client";

import { useEffect, useState } from "react";
import "../home.css";

const images = [
  "/img1.png",
  "/img2.png",
  
];

export default function Carousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000); // cada 4 segundos

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="carouselContainer">
      <img
        src={images[index]}
        className="carouselImage"
        alt="travel"
      />

      <div className="carouselDots">
        {images.map((_, i) => (
          <span
            key={i}
            className={i === index ? "dot active" : "dot"}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}