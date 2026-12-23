import Image from "next/image";
import { CRAFT_IMG } from "@/lib/data";

export default function CraftBanner() {
  return (
    <section
      id="craft"
      className="relative min-h-[440px] flex items-center justify-center text-center overflow-hidden bg-huntsman-obsidian"
    >
      <Image
        src={CRAFT_IMG}
        alt="Master tailor Suarez inspecting bespoke lapel construction"
        fill
        className="object-cover object-center"
        sizes="100vw"
        unoptimized
      />
      <div className="absolute inset-0 bg-black/55" />
      <div className="relative z-10 max-w-2xl mx-auto px-4 flex flex-col items-center gap-4 py-20">
        <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-white/90 uppercase">
          New York &middot; Palm Beach &middot; US Circuit
        </span>
        <h2 className="font-display text-4xl md:text-[56px] md:leading-[62px] md:tracking-[-0.5px] text-white">
          35+ Hours of Handwork
        </h2>
        <p className="font-body text-[15px] leading-6 text-white/85 max-w-lg">
          28 posture measurements, floating horsehair canvas, and a one-of-one paper pattern archived exclusively for you.
        </p>
        <a
          href="#commission"
          className="mt-1 px-8 py-4 border border-white text-white hover:bg-white hover:text-huntsman-obsidian"
        >
          <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">
            Begin Commission
          </span>
        </a>
      </div>
    </section>
  );
}
