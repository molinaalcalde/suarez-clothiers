"use client";

import { useState } from "react";
import Image from "next/image";
import { LOGO_URL } from "@/lib/data";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setSubscribed(true);
      setEmail("");
    } catch {
      setSubscribed(true);
    }
  };

  return (
    <footer className="bg-huntsman-obsidian text-white pt-20 pb-12">
      <div className="max-w-[1360px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/15">
          {/* Newsletter */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-white uppercase">
              Discover the World of Suarez
            </span>
            <p className="font-body text-[13px] leading-[21px] tracking-[0.1px] text-white/75 max-w-sm">
              Receive seasonal trunk-show dates and private cloth arrivals across the United States.
            </p>
            {!subscribed ? (
              <form onSubmit={handleNewsletter} className="flex items-stretch max-w-sm">
                <input
                  type="email"
                  required
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-label="Email address"
                  className="flex-1 bg-white text-huntsman-obsidian px-4 py-2 text-[13px] border-0 focus:ring-0"
                />
                <button
                  type="submit"
                  className="px-6 py-2 border border-white text-white font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase hover:bg-white hover:text-huntsman-obsidian"
                >
                  Sign Up
                </button>
              </form>
            ) : (
              <p className="font-body text-[13px] text-huntsman-gold">Thank you for subscribing.</p>
            )}
            <div className="flex items-center gap-6 pt-1">
              <a
                href="https://www.instagram.com/suarezclothiers/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-white inline-flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-base">photo_camera</span>
                <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">@suarezclothiers</span>
              </a>
            </div>
          </div>

          {/* About */}
          <div className="md:col-span-3 flex flex-col gap-1">
            <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-white uppercase mb-2">
              About Suarez
            </span>
            <a href="#wardrobe" className="font-body text-[13px] leading-[21px] text-white/75 hover:text-white">The Four Arenas</a>
            <a href="#craft" className="font-body text-[13px] leading-[21px] text-white/75 hover:text-white">Bespoke Architecture</a>
            <a href="#perspectives" className="font-body text-[13px] leading-[21px] text-white/75 hover:text-white">Patron Perspectives</a>
            <a href="#commission" className="font-body text-[13px] leading-[21px] text-white/75 hover:text-white">Cutting Ticket</a>
          </div>

          {/* Help */}
          <div className="md:col-span-3 flex flex-col gap-1">
            <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-white uppercase mb-2">
              How May We Help You?
            </span>
            <a href="mailto:concierge@suarezclothiers.com" className="font-body text-[13px] leading-[21px] text-white/75 hover:text-white">
              concierge@suarezclothiers.com
            </a>
            <a href="tel:+12125550194" className="font-body text-[13px] leading-[21px] text-white/75 hover:text-white">
              +1 (212) 555-0194
            </a>
            <a href="#commission" className="font-body text-[13px] leading-[21px] text-white/75 hover:text-white">Make an Appointment</a>
            <a href="#faq" className="font-body text-[13px] leading-[21px] text-white/75 hover:text-white">FAQs</a>
          </div>

          {/* Locations */}
          <div className="md:col-span-2 flex flex-col gap-1">
            <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-white uppercase mb-2">
              Locations
            </span>
            <span className="font-body text-[13px] leading-[21px] text-white/90 uppercase">New York &middot; NJ</span>
            <span className="font-body text-[13px] leading-[21px] text-white/70">Weekly Private Fittings</span>
            <span className="font-body text-[13px] leading-[21px] text-white/90 uppercase mt-2">US Trunk Shows</span>
            <span className="font-body text-[13px] leading-[21px] text-white/70">Palm Beach &middot; Chicago &middot; Dallas &middot; Beverly Hills</span>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-white/60 uppercase">
            &copy; 2027 Suarez &middot; Suarez Clothiers &middot; All Rights Reserved
          </span>
          <Image
            src={LOGO_URL}
            alt="Suarez Bespoke Tailors Crest"
            width={40}
            height={40}
            className="h-10 w-auto object-contain invert contrast-150 brightness-125 mix-blend-screen"
            unoptimized
          />
        </div>
      </div>
    </footer>
  );
}
