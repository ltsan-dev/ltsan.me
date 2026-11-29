// Zine.tsx
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import type { StaticImageData } from "next/image";
import HTMLFlipBook from "react-pageflip-enhanced";

type FlipApi = {
  pageFlip: () => { flipNext: () => void; flipPrev: () => void };
};

export function Zine({ images }: { images: StaticImageData[] }) {
  const book = useRef<FlipApi | null>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight") book.current?.pageFlip().flipNext();
      if (e.key === "ArrowLeft") book.current?.pageFlip().flipPrev();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="flex flex-col items-center gap-3">
    <div className="w-full max-w-[50rem]">
        <HTMLFlipBook
        ref={book}
        width={400}
        height={465}
        size="stretch"
        minWidth={160}
        maxWidth={400}
        minHeight={186}
        maxHeight={465}
        showCover
        usePortrait
        showPageCorners={false}
        maxShadowOpacity={0.3}
        flippingTime={800}
        >
          {images.map((img, i) => (
            <div key={i} data-density="hard">
              <div className="relative h-full w-full bg-white">
                <Image
                  src={img}
                  alt={`Zine page ${i + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 554px"
                  className="object-contain"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: `linear-gradient(to ${i % 2 === 1 ? "left" : "right"}, rgba(0,0,0,0.28), rgba(0,0,0,0.08) 6%, transparent 14%)`,
                  }}
                />
              </div>
            </div>
          ))}
        </HTMLFlipBook>
      </div>
      <div className="flex gap-3">
        <button type="button" onClick={() => book.current?.pageFlip().flipPrev()}>
          ← Previous
        </button>
        <button type="button" onClick={() => book.current?.pageFlip().flipNext()}>
          Next →
        </button>
      </div>
    </div>
  );
}