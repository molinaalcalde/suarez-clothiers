"use client";

import Image from "next/image";
import { locationCards } from "@/lib/data";

export default function Locations() {
  return (
    <section id="locations" className="py-20 bg-huntsman-white border-b border-huntsman-stone">
      <div className="max-w-[1360px] mx-auto px-4 md:px-8">
        <div className="text-center max-w-xl mx-auto mb-12 flex flex-col gap-1">
          <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-slate uppercase">
            Our Locations
          </span>
          <h2 className="font-display text-[28px] leading-8 md:text-4xl md:leading-[42px] md:tracking-[-0.3px] text-huntsman-obsidian">
            Where to Find Us
          </h2>
          <p className="font-body text-[13px] leading-[21px] tracking-[0.1px] text-huntsman-slate">
            Private office, residence, and country club fittings across the United States.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {locationCards.map((loc, i) => (
            <a key={i} href="#commission" className="group flex flex-col gap-2">
              <div className="aspect-[4/3] bg-huntsman-ivory overflow-hidden relative">
                <Image
                  src={loc.img}
                  alt={loc.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  unoptimized
                />
              </div>
              <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-slate uppercase mt-1">
                {loc.schedule}
              </span>
              <h3 className="font-display text-2xl leading-[30px] tracking-[-0.1px] text-huntsman-obsidian">
                {loc.title}
              </h3>
              <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-obsidian uppercase underline underline-offset-4 group-hover:text-huntsman-oxblood w-fit">
                Find Out More
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
