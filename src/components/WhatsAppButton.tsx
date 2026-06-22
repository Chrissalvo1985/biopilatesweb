"use client";

import { SITE } from "@/lib/constants";
import { MessageCircle, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export function WhatsAppButton() {
  const [showBubble, setShowBubble] = useState(true);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {showBubble && (
        <div className="relative max-w-[220px] rounded-2xl border border-bio-green/10 bg-white px-4 py-3 text-sm text-bio-charcoal shadow-xl">
          <button
            type="button"
            onClick={() => setShowBubble(false)}
            className="absolute -right-2 -top-2 rounded-full bg-bio-charcoal p-1 text-white"
            aria-label="Cerrar"
          >
            <X size={12} />
          </button>
          ¿Cómo podemos ayudarte?
        </div>
      )}
      <Link
        href={`https://wa.me/${SITE.phoneHref}?text=${encodeURIComponent(SITE.whatsappMessage)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/40 transition hover:scale-105 hover:shadow-xl"
      >
        <MessageCircle size={28} fill="currentColor" strokeWidth={0} />
      </Link>
    </div>
  );
}
