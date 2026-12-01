import { useState, useRef, useEffect } from 'react';
import { Phone, PhoneCall, X } from 'lucide-react';
import { contactInfo } from '@/data/services';

export default function CallFloatingButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close popup when clicking outside or pressing Escape
  useEffect(() => {
    function handleClickOutside(event: MouseEvent | TouchEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const phoneNumbers =
    contactInfo.phones && contactInfo.phones.length > 0
      ? contactInfo.phones
      : ['9944817412', '9943893668'];

  return (
    <aside
      ref={containerRef}
      aria-label="Direct Phone Helpline"
      className="fixed bottom-[88px] right-5 sm:bottom-[104px] sm:right-6 z-50 flex items-center gap-2 group"
    >
      {/* Tooltip on Desktop */}
      {!isOpen && (
        <span
          className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white text-[#004fa0] text-xs font-semibold shadow-xl border border-slate-200 transition-all duration-300 pointer-events-none whitespace-nowrap ${hovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'
            }`}
        >
          <span className="w-2 h-2 rounded-full bg-[#fc6102] animate-ping" />
          <span>Call Helpline ({phoneNumbers.join(' / ')})</span>
        </span>
      )}

      {/* Quick Call Numbers Modal Card */}
      {isOpen && (
        <div className="absolute bottom-16 sm:bottom-20 right-0 w-72 sm:w-80 bg-white/98 backdrop-blur-xl rounded-3xl shadow-2xl border border-slate-200 p-4 animate-fade-in z-50 text-slate-800">
          {/* Header */}
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#fc6102] animate-ping" />
              <div>
                <span className="block text-xs font-bold text-[#004fa0] leading-tight">
                  24/7 Priority Helpline
                </span>
                <span className="text-[10px] text-[#fc6102] font-semibold">
                  Instant technician response
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
              aria-label="Close hotline menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Numbers list */}
          <div className="space-y-2.5">
            {phoneNumbers.map((phone, idx) => (
              <a
                key={phone}
                href={`tel:+91${phone}`}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 hover:bg-orange-50 border border-slate-200 hover:border-[#fc6102]/50 transition-all duration-200 hover:scale-[1.02] shadow-xs group/item"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#004fa0] text-white flex items-center justify-center shadow-xs">
                    {idx === 0 ? <PhoneCall className="w-4 h-4 animate-pulse text-[#fc6102]" /> : <Phone className="w-4 h-4" />}
                  </span>
                  <div>
                    <span className="block font-black text-base text-[#004fa0] group-hover/item:text-[#fc6102] tracking-wide">
                      {phone}
                    </span>
                    <span className="text-[10px] text-slate-500 font-medium">
                      Doorstep Technician • Immediate Dispatch
                    </span>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#fc6102] bg-orange-100/80 px-2.5 py-1 rounded-lg">
                  Call Now
                </span>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label="Toggle Phone Hotline Menu"
        className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#004fa0] hover:bg-[#003d7c] text-white shadow-2xl shadow-blue-950/30 hover:scale-110 active:scale-95 transition-all duration-300 group/btn border-2 border-white"
      >
        <span className="absolute -inset-1 rounded-full bg-[#fc6102]/30 animate-ping pointer-events-none" />
        <Phone className="w-6 h-6 sm:w-7 sm:h-7 relative z-10 transition-transform group-hover/btn:rotate-12 duration-300 text-[#fc6102]" />
      </button>
    </aside>
  );
}
