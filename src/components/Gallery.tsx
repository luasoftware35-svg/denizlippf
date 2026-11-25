"use client";

import { useCallback, useState } from "react";
import { Lightbox } from "./Lightbox";
import { Reveal } from "./Reveal";
import { Shot } from "./Shot";

const shots = [
  {
    src: "/images/frame-inside.jpg",
    alt: "Inside PDR-PPF atölyesi, Merkezefendi Denizli",
  },
  {
    src: "/images/frame-propel.jpg",
    alt: "Inside Denizli’de Propel 190 mikron PPF uygulaması",
  },
  {
    src: "/images/frame-shop.jpg",
    alt: "Inside Denizli PPF-PDR atölyesi, Merkezefendi",
  },
  {
    src: "/images/frame-pdr.jpg",
    alt: "Denizli boyasız göçük düzeltme kapı detayı — Inside PDR",
  },
  {
    src: "/images/frame-ppf.jpg",
    alt: "Inside PPF kaplama atölyesi",
  },
  {
    src: "/images/frame-bmw.jpg",
    alt: "Inside atölyesinde teslim edilen araç",
  },
  {
    src: "/images/frame-volvo.jpg",
    alt: "Tam araç PPF ve göçük onarımı — Denizli PPF",
  },
  {
    src: "/images/frame-bay.jpg",
    alt: "Inside Denizli atölye içi",
  },
];

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);

  return (
    <section id="atolye" className="bg-white py-16 sm:py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-10">
        <Reveal>
          <p className="kicker-in text-center text-[12px] tracking-[0.32em] text-gold uppercase">
            Denizli atölye
          </p>
          <h2 className="mt-4 text-center text-[1.85rem] font-medium tracking-tight sm:text-4xl md:text-5xl">
            Denizli göçük ve PPF işleri
          </h2>
          <span className="rule rule-center" aria-hidden />
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-4 lg:grid-cols-3">
          {shots.map((shot, i) => (
            <Reveal
              key={shot.src}
              delay={i * 0.07}
              from="clip"
              className={i === 0 ? "col-span-2 lg:col-span-1" : undefined}
            >
              <button
                type="button"
                className="block w-full cursor-zoom-in text-left"
                aria-label={`${shot.alt}. Büyüt`}
                onClick={() => setIndex(i)}
              >
                <Shot
                  src={shot.src}
                  alt={shot.alt}
                  sizes={
                    i === 0
                      ? "(max-width: 1024px) 100vw, 33vw"
                      : "(max-width: 1024px) 50vw, 33vw"
                  }
                />
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      {index !== null ? (
        <Lightbox images={shots} index={index} onClose={close} onIndex={setIndex} />
      ) : null}
    </section>
  );
}
