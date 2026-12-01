import { useState } from 'react';
import { getWhatsAppUrl, WHATSAPP_PHONE } from '@/lib/whatsapp';

export default function WhatsAppFloatingButton() {
  const [hovered, setHovered] = useState(false);

  return (
    <aside
      aria-label="Contact options"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex items-center gap-2 group"
    >
      {/* Tooltip on Desktop */}
      <span
        className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white text-[#004fa0] text-xs font-semibold shadow-2xl border border-slate-200 transition-all duration-300 pointer-events-none whitespace-nowrap ${
          hovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'
        }`}
      >
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
        <span>Book on WhatsApp ({WHATSAPP_PHONE})</span>
      </span>

      {/* Floating Action Button */}
      <a
        href={getWhatsAppUrl('Hello Hap Serv, I would like to book a doorstep service.')}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label={`Chat with Hap Serv on WhatsApp at ${WHATSAPP_PHONE}`}
        className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-2xl shadow-emerald-500/40 hover:shadow-emerald-500/60 hover:scale-110 active:scale-95 transition-all duration-300 group/btn border-2 border-white"
      >
        {/* Pulsing Ripple Effect */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366]/40 animate-ping pointer-events-none" />

        {/* Official WhatsApp Vector Icon */}
        <svg
          viewBox="0 0 32 32"
          className="w-7 h-7 sm:w-8 sm:h-8 fill-current relative z-10 transition-transform group-hover/btn:rotate-12 duration-300"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M16 2C8.268 2 2 8.268 2 16c0 2.766.8 5.344 2.188 7.525L2.5 30l6.656-1.656A13.916 13.916 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.625c-2.344 0-4.544-.656-6.425-1.781l-.456-.275-4.288 1.069 1.144-4.181-.3-.475A11.536 11.536 0 014.375 16c0-6.419 5.206-11.625 11.625-11.625 6.419 0 11.625 5.206 11.625 11.625 0 6.419-5.206 11.625-11.625 11.625zm6.381-8.719c-.35-.175-2.069-1.025-2.394-1.144-.319-.119-.556-.175-.788.175-.238.35-.919 1.144-1.125 1.375-.206.238-.413.263-.763.088-.35-.175-1.481-.544-2.819-1.738-1.044-.931-1.75-2.081-1.956-2.431-.206-.35-.025-.544.15-.719.163-.156.35-.413.525-.619.175-.206.238-.35.35-.581.119-.238.056-.444-.025-.619-.088-.175-.788-1.9-1.081-2.6-.288-.688-.575-.594-.788-.606-.2-.006-.438-.006-.675-.006s-.619.088-.944.444c-.325.35-1.244 1.219-1.244 2.969s1.275 3.444 1.45 3.681c.175.238 2.506 3.825 6.069 5.363.85.369 1.513.588 2.031.75.856.275 1.631.238 2.25.144.688-.1 2.069-.85 2.363-1.669.294-.825.294-1.531.206-1.675-.088-.144-.319-.231-.669-.406z" />
        </svg>
      </a>
    </aside>
  );
}
