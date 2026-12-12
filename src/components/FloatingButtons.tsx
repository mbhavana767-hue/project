
import { Phone } from 'lucide-react';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { SITE } from '@/data/site';

export function FloatingButtons() {
  return (
    <>
      {/* WhatsApp button - Bottom Right */}
      <a
        href={SITE.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group fixed bottom-5 right-5 z-50 flex items-center"
      >
        <span className="pointer-events-none mr-3 hidden rounded-full bg-midnight-800/95 px-4 py-2 text-xs font-medium uppercase tracking-wider text-ivory opacity-0 shadow-lg ring-1 ring-gold-500/40 transition-all duration-300 group-hover:opacity-100 sm:block">
          Chat With Us
        </span>

        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_0_24px_rgba(37,211,102,0.55)] transition-transform duration-300 group-hover:scale-110 group-hover:shadow-[0_0_36px_rgba(37,211,102,0.75)]">
          <WhatsAppIcon size={29} />
        </span>
      </a>

      {/* Call button - Bottom Left */}
      <a
        href={SITE.telUrl}
        aria-label="Call Psychic Veera"
        className="group fixed bottom-5 right-5 z-50 flex items-center translate-y-[-68px]"
      >
        <span className="pointer-events-none ml-3 hidden rounded-full bg-midnight-800/95 px-4 py-2 text-xs font-medium uppercase tracking-wider text-ivory opacity-0 shadow-lg ring-1 ring-gold-500/40 transition-all duration-300 group-hover:opacity-100 sm:block">
          Call Psychic Veera
        </span>

        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1faa53] text-white shadow-[0_0_20px_rgba(31,170,83,0.5)] transition-transform duration-300 group-hover:scale-110 group-hover:shadow-[0_0_32px_rgba(31,170,83,0.7)]">
          <Phone size={22} fill="currentColor" strokeWidth={0} />
        </span>
      </a>
    </>
  );
}
