import { ArrowUpRight, MapPin } from "lucide-react";
import { site } from "@/lib/site";

export function LocationMap({ className = "" }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[2rem] border border-line bg-[#eef2f6] ${className}`}>
      {/* Stylised map illustration */}
      <svg viewBox="0 0 640 480" className="absolute inset-0 h-full w-full" role="img" aria-label="Illustrative map showing Lotus Hospital in Nashik">
        <rect width="640" height="480" fill="#eef2f6" />
        {/* green areas */}
        <rect x="28" y="40" width="150" height="110" rx="18" fill="#dcece2" />
        <rect x="470" y="300" width="150" height="140" rx="22" fill="#dcece2" />
        <rect x="430" y="40" width="180" height="90" rx="16" fill="#e3e9f0" />
        <circle cx="110" cy="330" r="62" fill="#dcece2" />
        <circle cx="110" cy="330" r="40" fill="#cfe5d7" />
        {/* block buildings */}
        {[
          [220, 60, 70, 46], [310, 48, 86, 58], [220, 130, 56, 40], [300, 130, 96, 44],
          [230, 320, 80, 50], [340, 320, 70, 60], [240, 400, 100, 46], [120, 200, 64, 44],
          [500, 170, 82, 50], [420, 240, 60, 40],
        ].map(([x, y, w, h], i) => (
          <rect key={i} x={x} y={y} width={w} height={h} rx="8" fill="#ffffff" stroke="#e2e8f0" />
        ))}
        {/* river */}
        <path d="M-20 440 C120 390 190 470 320 430 C440 392 520 450 660 400 L660 500 L-20 500 Z" fill="#d6e7f5" />
        <path d="M-20 460 C130 412 200 486 330 448 C450 412 520 468 660 422" fill="none" stroke="#bfd9ef" strokeWidth="4" />
        {/* roads */}
        <path d="M0 250 H640" stroke="#ffffff" strokeWidth="26" />
        <path d="M0 250 H640" stroke="#d9e1ea" strokeWidth="2" strokeDasharray="10 12" />
        <path d="M380 0 V480" stroke="#ffffff" strokeWidth="22" />
        <path d="M380 0 V480" stroke="#d9e1ea" strokeWidth="2" strokeDasharray="10 12" />
        <path d="M180 0 L260 480" stroke="#ffffff" strokeWidth="16" />
        <path d="M0 150 C120 160 240 120 380 150 C480 172 560 130 640 140" stroke="#ffffff" strokeWidth="14" />
        <path d="M0 360 C120 340 250 372 380 350 C470 334 560 356 640 340" stroke="#ffffff" strokeWidth="12" />
        {/* labels */}
        <text x="420" y="130" fontFamily="Manrope, sans-serif" fontWeight="700" fontSize="12" fill="#94a3b8">COLLEGE ROAD</text>
        <text x="42" y="300" fontFamily="Manrope, sans-serif" fontWeight="700" fontSize="12" fill="#94a3b8">GANGAPUR ROAD</text>
        <text x="412" y="300" fontFamily="Manrope, sans-serif" fontWeight="700" fontSize="12" fill="#94a3b8">NASHIK–PUNE ROAD</text>
        {/* pin rings */}
        <circle cx="380" cy="250" r="58" fill="rgba(194,45,45,0.08)" />
        <circle cx="380" cy="250" r="34" fill="rgba(194,45,45,0.14)" />
        <circle cx="380" cy="250" r="16" fill="#C22D2D" />
        <circle cx="380" cy="250" r="6" fill="#ffffff" />
      </svg>

      {/* animated pin */}
      <div className="pointer-events-none absolute left-[59.4%] top-[52%] -translate-x-1/2 -translate-y-full">
        <div className="relative">
          <span className="pulse-dot absolute -bottom-1 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-brand/50" />
          <span className="relative inline-flex h-11 w-11 -translate-y-1 items-center justify-center rounded-full rounded-bl-none bg-brand text-white shadow-[0_12px_24px_-8px_rgba(194,45,45,0.8)]">
            <MapPin className="h-5 w-5" />
          </span>
        </div>
      </div>

      {/* Top-left label */}
      <div className="absolute left-4 top-4 max-w-[230px] rounded-2xl bg-white/95 px-4 py-3 shadow-[0_14px_30px_-18px_rgba(16,24,40,0.4)] backdrop-blur sm:left-5 sm:top-5">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-soft text-brand">
            <MapPin className="h-4 w-4" />
          </span>
          <div>
            <p className="font-display text-[13.5px] font-extrabold leading-tight text-ink">{site.address.hospital}</p>
            <p className="text-[11.5px] text-muted">Nashik, Maharashtra</p>
          </div>
        </div>
      </div>

      {/* Directions button */}
      <a
        href={site.directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2.5 font-display text-[13px] font-bold text-ink shadow-[0_14px_30px_-16px_rgba(16,24,40,0.5)] transition hover:-translate-y-0.5 hover:text-brand sm:bottom-5 sm:right-5"
      >
        Get directions
        <ArrowUpRight className="h-4 w-4 text-brand" />
      </a>
      <span className="absolute bottom-4 left-4 hidden rounded-full bg-white/80 px-3 py-1.5 text-[11px] font-medium text-muted backdrop-blur sm:block">
        Illustrative map
      </span>
    </div>
  );
}
