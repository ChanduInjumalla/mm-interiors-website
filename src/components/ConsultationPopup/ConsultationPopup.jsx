import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { trackFormSubmission, trackWhatsAppClick } from '../../utils/analytics';
import { submitLeadForm } from '../../utils/formSubmit';
import { LEAD_SENT_KEY, markLeadSent } from '../../utils/leadStatus';
import { useTimedPopup } from '../../utils/useTimedPopup';
import { businessInfo } from '../../data/businessInfo';
import { CloseIcon } from '../Icons/Icons';
import './ConsultationPopup.css';

const SERVICES = [
  'Full Home Interiors', 'Modular Kitchen', 'Bedroom Interiors', 'Living Room Interiors', 'Wardrobe Design',
  '2BHK Interiors', '3BHK Interiors', '4BHK / Villa Interiors', 'Home Renovation', 'Other',
];

/**
 * ConsultationPopup: a short enquiry form that opens by itself every
 * 15 seconds until an enquiry is sent.
 */
export default function ConsultationPopup() {
  const { isOpen, close } = useTimedPopup(LEAD_SENT_KEY);
  const [form, setForm] = useState({ name: '', phone: '', service: SERVICES[0] });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const cardRef = useRef(null);

  // Lock the page, move focus in, close on Escape, and give focus back
  useEffect(() => {
    if (!isOpen) return undefined;
    const previous = document.activeElement;
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    cardRef.current?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      previous?.focus?.({ preventScroll: true });
    };
  }, [isOpen, close]);

  if (!isOpen) return null;

  const set = (key) => (e) => {
    setForm({ ...form, [key]: e.target.value });
    setErrors({ ...errors, [key]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = {};
    if (!form.name.trim()) found.name = 'Please enter your name';
    if (form.phone.replace(/\D/g, '').length < 10) found.phone = 'Please enter a valid 10-digit phone number';
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus('sending');
    const { offline, fallback, result } = await submitLeadForm(form, 'Consultation Popup');
    if (offline || (fallback && !result?.success)) {
      setStatus('failed');
      return;
    }
    trackFormSubmission('consultation_popup');
    markLeadSent();
    setStatus('sent');
  };

  const whatsappUrl = businessInfo.whatsapp.messageLink(
    `Hello MM Interiors, I would like to book a free consultation for ${form.service}.${form.name.trim() ? ` My name is ${form.name.trim()}.` : ''}`
  );

  return createPortal(
    <div className="consult-popup" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div ref={cardRef} tabIndex={-1} className="consult-popup__card" role="dialog" aria-modal="true" aria-labelledby="consult-popup-title">
        <button type="button" className="consult-popup__close" onClick={close} aria-label="Close consultation form">
          <CloseIcon size={20} />
        </button>
        <img className="consult-popup__photo" src="/images/full-home-interior.jpg" alt="" />

        <div className="consult-popup__body">
          {status === 'sent' ? (
            <div role="status">
              <h2 id="consult-popup-title" className="consult-popup__title">Thank You!</h2>
              <p className="consult-popup__text">We've received your enquiry. Our design team will get in touch with you shortly.</p>
              <button type="button" className="btn btn--primary btn--full" onClick={close}>Continue Browsing</button>
            </div>
          ) : (
            <>
              <h2 id="consult-popup-title" className="consult-popup__title">Book Free Consultation</h2>
              <p className="consult-popup__text">Tell us a little about your project and our team will get in touch with you.</p>
              <form onSubmit={handleSubmit} noValidate>
                <label className="form-label" htmlFor="popup-name">Name *</label>
                <input id="popup-name" type="text" autoComplete="name" className={`form-input ${errors.name ? 'is-error' : ''}`} placeholder="Your Name" value={form.name} onChange={set('name')} aria-invalid={Boolean(errors.name)} />
                {errors.name && <span className="form-error" role="alert">{errors.name}</span>}

                <label className="form-label" htmlFor="popup-phone">Phone Number *</label>
                <input id="popup-phone" type="tel" autoComplete="tel" className={`form-input ${errors.phone ? 'is-error' : ''}`} placeholder="Your Phone Number" value={form.phone} onChange={set('phone')} aria-invalid={Boolean(errors.phone)} />
                {errors.phone && <span className="form-error" role="alert">{errors.phone}</span>}

                <label className="form-label" htmlFor="popup-service">What are you looking for?</label>
                <select id="popup-service" className="form-select" value={form.service} onChange={set('service')}>
                  {SERVICES.map((name) => <option key={name}>{name}</option>)}
                </select>

                {status === 'failed' && (
                  <p className="form-error" role="alert">Your enquiry could not be sent. Please try again or message us on WhatsApp.</p>
                )}
                <button type="submit" className="btn btn--primary btn--full consult-popup__submit" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending...' : 'Book Free Consultation'}
                </button>
              </form>
              <p className="consult-popup__help">
                Need instant help? <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={trackWhatsAppClick}>Chat on WhatsApp</a>
              </p>
            </>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
