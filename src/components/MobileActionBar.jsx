import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Bot, Compass, Send, Stamp } from 'lucide-react';
import { SocialIcon } from './ui';
import { useEnquiry } from './EnquiryModal';
import { paths } from '../config/site';
import { whatsappHref } from '../config/business';

/**
 * Mobile-only bottom action bar (hidden from md up, where the floating buttons are used).
 * WhatsApp Us · Tours · [Enquire] · Visa · Assistant — every action reads the central contact config.
 */
export default function MobileActionBar() {
  const { openEnquiry } = useEnquiry();
  const [assistantOpen, setAssistantOpen] = useState(false);
  const wa = whatsappHref('Hello Travenso Travel, I would like to plan a trip.');

  useEffect(() => {
    const on = (e) => setAssistantOpen(!!e.detail?.open);
    window.addEventListener('travenso:assistant-state', on);
    return () => window.removeEventListener('travenso:assistant-state', on);
  }, []);

  const item = 'flex flex-1 flex-col items-center justify-center gap-1 py-2 text-[11px] font-semibold text-navy/70 transition active:scale-95';
  const icon = 'flex h-9 w-9 items-center justify-center rounded-2xl transition';

  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-50 md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="relative mx-2 mb-2 flex items-stretch rounded-[1.75rem] bg-white/95 px-1 shadow-[0_-8px_40px_-12px_rgba(16,35,67,0.45)] ring-1 ring-navy/10 backdrop-blur-xl">
        {wa ? (
          <a href={wa} target="_blank" rel="noopener noreferrer" className={item} aria-label="Chat on WhatsApp">
            <span className={`${icon} bg-navy text-white`}><SocialIcon name="whatsapp" className="h-[18px] w-[18px]" /></span>
            WhatsApp Us
          </a>
        ) : (
          <span className={`${item} opacity-40`}><span className={`${icon} bg-navy/5`}><SocialIcon name="whatsapp" className="h-[18px] w-[18px]" /></span>WhatsApp</span>
        )}

        <NavLink to={paths.tours} className={({ isActive }) => `${item} ${isActive ? '!text-flame' : ''}`}>
          {({ isActive }) => (
            <>
              <span className={`${icon} ${isActive ? 'bg-gold-light text-flame' : 'bg-navy/5 text-navy'}`}><Compass className="h-[18px] w-[18px]" /></span>
              Tours
            </>
          )}
        </NavLink>

        {/* Raised centre action */}
        <div className="flex flex-1 justify-center">
          <button
            type="button"
            onClick={() => openEnquiry({ productName: 'Trip planning enquiry', category: 'Plan your trip', title: 'Plan your trip', intro: 'Share a few details and our team will design your itinerary.' })}
            className="-mt-6 flex flex-col items-center gap-1 text-[11px] font-semibold text-navy active:scale-95"
            aria-haspopup="dialog"
          >
            <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-sunset text-white shadow-gold ring-[5px] ring-white">
              <span className="absolute inset-0 animate-pulseRing rounded-full bg-gold/50" aria-hidden="true" />
              <Send className="relative h-6 w-6 -rotate-12" />
            </span>
            Enquire
          </button>
        </div>

        <NavLink to={paths.visa} className={({ isActive }) => `${item} ${isActive ? '!text-flame' : ''}`}>
          {({ isActive }) => (
            <>
              <span className={`${icon} ${isActive ? 'bg-gold-light text-flame' : 'bg-navy/5 text-navy'}`}><Stamp className="h-[18px] w-[18px]" /></span>
              Visa
            </>
          )}
        </NavLink>

        <button
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent('travenso:assistant-toggle'))}
          className={item}
          aria-label="Open Travel Assistant"
          aria-pressed={assistantOpen}
        >
          <span className={`${icon} ${assistantOpen ? 'bg-navy text-gold-soft' : 'bg-navy/5 text-navy'}`}><Bot className="h-[18px] w-[18px]" /></span>
          Assistant
        </button>

      </div>
    </nav>
  );
}