import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { trackPhoneClick, trackWhatsAppClick, trackCTAClick } from '../../utils/analytics';
import { businessInfo } from '../../data/businessInfo';
import './ContactFloat.css';

const WHATSAPP_URL = businessInfo.whatsapp.messageLink(
  'Hello MM Interiors, I am visiting your website and would like to get a quote/consultation for my home.'
);

const HANDSET = 'M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.4 11.4 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02z';

const CallLogo = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="24" cy="24" r="24" fill="#1A73E8" />
    <path d={HANDSET} fill="#fff" transform="translate(10.2 10.2) scale(1.15)" />
  </svg>
);

const QuoteLogo = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="24" cy="24" r="24" fill="#11506A" />
    <path d="M16.5 11h10.2L34 18.3V35a2 2 0 0 1-2 2H16.5a2 2 0 0 1-2-2V13a2 2 0 0 1 2-2z" fill="#fff" />
    <path d="M26.7 11 34 18.3h-5.3a2 2 0 0 1-2-2z" fill="#9CC3D3" />
    <path d="M18.5 23h11M18.5 27.5h11M18.5 32h6.5" stroke="#11506A" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const WhatsAppLogo = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#25D366" d="M20.465 3.488A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.478-8.413z" />
    <path fill="#fff" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
  </svg>
);

/**
 * ContactFloat: the WhatsApp logo at the side of the screen. The arrow above
 * it opens the Call and Get Quote options.
 */
export default function ContactFloat() {
  const { pathname } = useLocation();
  // Remembering the page it was opened on closes the menu after navigation
  const [openOn, setOpenOn] = useState(null);
  const isOpen = openOn === pathname;
  const ref = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onPointer = (e) => { if (!ref.current?.contains(e.target)) setOpenOn(null); };
    const onKey = (e) => { if (e.key === 'Escape') setOpenOn(null); };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

  return (
    <div className={`contact-float ${isOpen ? 'is-open' : ''}`} ref={ref}>
      <div className="contact-float__more" id="contact-float-more">
        <Link to="/get-free-quote" className="contact-float__item" onClick={() => { setOpenOn(null); trackCTAClick('Get Quote - Floating'); }}>
          <span className="contact-float__label">Get Quote</span>
          <QuoteLogo />
        </Link>
        <a href={`tel:+91${businessInfo.phone.primary}`} className="contact-float__item" onClick={trackPhoneClick}>
          <span className="contact-float__label">Call</span>
          <CallLogo />
        </a>
      </div>

      <button
        type="button"
        className="contact-float__toggle"
        onClick={() => setOpenOn(isOpen ? null : pathname)}
        aria-expanded={isOpen}
        aria-controls="contact-float-more"
        aria-label={isOpen ? 'Hide contact options' : 'Show more contact options'}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m5 15.5 7-7 7 7" />
        </svg>
      </button>

      <a href={WHATSAPP_URL} className="contact-float__item" target="_blank" rel="noopener noreferrer" onClick={trackWhatsAppClick} aria-label="Chat with MM Interiors on WhatsApp">
        <span className="contact-float__label" aria-hidden="true">WhatsApp</span>
        <WhatsAppLogo />
      </a>
    </div>
  );
}
