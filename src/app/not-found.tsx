import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-huntsman-obsidian flex items-center justify-center text-center px-4">
      <div className="flex flex-col items-center gap-6">
        <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-oxblood uppercase">
          Page Not Found
        </span>
        <h1 className="font-display text-4xl md:text-[56px] md:leading-[62px] text-white">
          404
        </h1>
        <p className="font-body text-[15px] leading-6 text-white/75 max-w-md">
          The page you are looking for does not exist. Return to the house of Suarez.
        </p>
        <Link
          href="/"
          className="px-8 py-4 border border-white text-white hover:bg-white hover:text-huntsman-obsidian"
        >
          <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">
            Return Home
          </span>
        </Link>
      </div>
    </div>
  );
}
