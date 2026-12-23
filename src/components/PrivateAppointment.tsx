import Image from "next/image";
import { APPOINTMENT_IMG } from "@/lib/data";

export default function PrivateAppointment() {
  return (
    <section className="bg-huntsman-ivory border-b border-huntsman-stone">
      <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-2">
        <div className="aspect-[4/3] lg:aspect-auto lg:min-h-[520px] overflow-hidden relative">
          <Image
            src={APPOINTMENT_IMG}
            alt="Hand-padded horsehair canvas and Milanese buttonhole detail"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            unoptimized
          />
        </div>
        <div className="px-8 py-20 md:px-12 flex flex-col justify-center gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-slate uppercase">
              Suarez &middot; Private Client Service
            </span>
            <span className="w-8 h-px bg-huntsman-obsidian" />
            <h2 className="font-display text-[28px] leading-8 md:text-4xl md:leading-[42px] md:tracking-[-0.3px] text-huntsman-obsidian">
              The Private Appointment
            </h2>
            <p className="font-body text-[15px] leading-6 text-huntsman-slate max-w-md">
              We bring curated Loro Piana and Dormeuil cloth books directly to your Manhattan office, Palm Beach club, or private residence&mdash;never e-commerce, always one-on-one.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-huntsman-stone">
            <div>
              <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-oxblood uppercase block">
                01 &middot; Week One
              </span>
              <span className="font-body text-[13px] leading-[21px] tracking-[0.1px] text-huntsman-obsidian">
                28 Posture Measures
              </span>
            </div>
            <div>
              <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-oxblood uppercase block">
                02 &middot; Week Four
              </span>
              <span className="font-body text-[13px] leading-[21px] tracking-[0.1px] text-huntsman-obsidian">
                Basted Canvas Fitting
              </span>
            </div>
            <div>
              <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-oxblood uppercase block">
                03 &middot; Week Seven
              </span>
              <span className="font-body text-[13px] leading-[21px] tracking-[0.1px] text-huntsman-obsidian">
                Lifetime Pattern Archive
              </span>
            </div>
          </div>

          <div>
            <a
              href="#commission"
              className="inline-block px-8 py-4 border border-huntsman-obsidian text-huntsman-obsidian hover:bg-huntsman-obsidian hover:text-white"
            >
              <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">
                Book An Appointment
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
