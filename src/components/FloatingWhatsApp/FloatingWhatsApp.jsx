import { useState, useEffect } from 'react';
import { trackWhatsAppClick } from '../../utils/analytics';
import { businessInfo } from '../../data/businessInfo';
import { CloseIcon, WhatsAppIcon } from '../Icons/Icons';
import './FloatingWhatsApp.css';

export default function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const [bubbleDismissed, setBubbleDismissed] = useState(false);

  useEffect(() => {
    // Show button after 1.5 seconds
    const btnTimer = setTimeout(() => setIsVisible(true), 1500);

    // Show chat bubble after 4 seconds (only once per session)
    const bubbleShown = sessionStorage.getItem('wa_bubble_shown');
    let bubbleTimer;
    if (!bubbleShown) {
      bubbleTimer = setTimeout(() => {
        setShowBubble(true);
        sessionStorage.setItem('wa_bubble_shown', '1');
      }, 4000);
    }

    return () => {
      clearTimeout(btnTimer);
      if (bubbleTimer) clearTimeout(bubbleTimer);
    };
  }, []);

  const whatsappUrl = businessInfo.whatsapp.messageLink(
    'Hello MM Interiors, I am visiting your website and would like to get a quote/consultation for my home.'
  );

  const handleDismissBubble = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setBubbleDismissed(true);
    setShowBubble(false);
  };

  if (!isVisible) return null;

  return (
    <div className="floating-wa">
      {/* Chat-style greeting bubble */}
      {showBubble && !bubbleDismissed && (
        <div className="floating-wa__bubble">
          <button
            className="floating-wa__bubble-close"
            onClick={handleDismissBubble}
            aria-label="Dismiss"
          >
            <CloseIcon size={16} />
          </button>
          <div className="floating-wa__bubble-header">
            <div className="floating-wa__bubble-avatar">MM</div>
            <div>
              <div className="floating-wa__bubble-name">MM Interiors</div>
              <div className="floating-wa__bubble-status">
                {businessInfo.hours.full}
              </div>
            </div>
          </div>
          <div className="floating-wa__bubble-msg">
            Need help with your home interiors? Chat with our design team for a free consultation.
          </div>
          <a
            href={whatsappUrl}
            className="btn btn--primary btn--full floating-wa__bubble-cta"
            target="_blank"
            rel="noopener noreferrer"
            onClick={trackWhatsAppClick}
          >
            <WhatsAppIcon size={17} />
            Start Chat
          </a>
        </div>
      )}

      {/* Green WhatsApp FAB */}
      <a
        href={whatsappUrl}
        className="floating-wa__btn"
        target="_blank"
        rel="noopener noreferrer"
        onClick={trackWhatsAppClick}
        aria-label="Chat on WhatsApp with MM Interiors"
      >
        <WhatsAppIcon size={28} />
      </a>
    </div>
  );
}
