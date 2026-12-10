import { MessageSquareText } from 'lucide-react';
import { m } from 'framer-motion';
import { useEnquiry } from './EnquiryModal';

/** Floating quick-enquiry button (bottom-left). WhatsApp sits on the right, above the Travel Assistant (FloatingActions). */
export default function FloatingContact() {
  const { openEnquiry } = useEnquiry();
  return (
    <div className="fixed bottom-6 left-6 z-40 hidden flex-col items-start gap-3 md:flex">
      <m.button
        type="button"
        initial={{ x: -80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.8, type: 'spring', damping: 18 }}
        onClick={() => openEnquiry({ productName: 'Trip planning', category: 'General enquiry', title: 'Quick enquiry' })}
        className="flex h-12 items-center gap-2 rounded-full bg-sunset px-4 text-sm font-semibold text-white shadow-gold ring-4 ring-white transition hover:scale-105"
      >
        <MessageSquareText className="h-4 w-4" /> <span>Enquire</span>
      </m.button>
    </div>
  );
}