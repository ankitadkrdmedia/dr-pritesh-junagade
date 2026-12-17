import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import { site } from "@/lib/site";

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-3 pb-[calc(0.55rem+env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-10px_30px_-18px_rgba(16,24,40,0.35)] backdrop-blur-xl md:hidden">
      <div className="grid grid-cols-2 gap-2.5">
        <a href={site.phoneHref} className="btn-secondary !px-4 !py-3 text-[14px]">
          <Phone className="h-4 w-4" />
          Call now
        </a>
        <Link href="/appointment" className="btn-primary !px-4 !py-3 text-[14px]">
          <CalendarCheck className="h-4 w-4" />
          Book Appointment
        </Link>
      </div>
    </div>
  );
}
