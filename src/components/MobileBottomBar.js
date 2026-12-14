"use client";

import { usePathname } from "next/navigation";
import { FaPhone, FaViber } from "react-icons/fa";
import { contact } from "@/data/contact";

export default function MobileBottomBar() {
  const pathname = usePathname();

  if (pathname?.startsWith("/uskoro")) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E6DCD6] bg-white px-3 py-2.5 shadow-[0_-4px_20px_rgba(49,70,83,0.08)] md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={contact.mobileHref}
          className="flex items-center justify-center gap-2 rounded-full bg-[#D89681] px-4 py-3 text-sm font-bold text-[#314653] shadow-xs transition-colors active:bg-[#C7836E]"
        >
          <FaPhone aria-hidden="true" className="text-xs" />
          <span>Pozovite nas</span>
        </a>
        <a
          href={contact.viberHref}
          className="flex items-center justify-center gap-2 rounded-full border-2 border-[#314653]/20 bg-white px-4 py-3 text-sm font-bold text-[#314653] shadow-xs transition-colors active:bg-[#F3EAE5]"
        >
          <FaViber aria-hidden="true" className="text-base text-[#314653]" />
          <span>Viber poruka</span>
        </a>
      </div>
    </div>
  );
}
