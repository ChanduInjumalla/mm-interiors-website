import SEOHead from '../../components/SEO/SEOHead';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import SectionHead from '../../components/SectionHead/SectionHead';
import ContactForm from '../../components/ContactForm/ContactForm';
import { trackPhoneClick, trackWhatsAppClick } from '../../utils/analytics';
import { businessInfo } from '../../data/businessInfo';
import '../../components/PageIntro/PageIntro.css';
import './ContactPage.css';

const PHONE = `+91${businessInfo.phone.primary}`;
const PHONE_SECONDARY = `+91${businessInfo.phone.secondary}`;
const WHATSAPP = businessInfo.whatsapp.number;
const EMAIL = businessInfo.email;

export default function ContactPage() {
  return (
    <>
      <SEOHead />
      <div className="container"><Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Contact' }]} /></div>

      <section className="section page-intro">
        <div className="container contact-layout">
          <div className="contact-layout__info">
            <h1 className="page-intro__name">Contact MM Interiors in Hyderabad</h1>
            <h2 className="page-intro__title">We Would Love to Hear From You</h2>
            <p className="contact-layout__lead">
              Ready to start your home interior project? Contact us for a free consultation. We will
              discuss your requirements and guide you through next steps.
            </p>

            <dl className="contact-list">
              <div>
                <dt>Call Us</dt>
                <dd><a href={`tel:${PHONE}`} onClick={trackPhoneClick}>{businessInfo.phone.primaryFormatted}</a></dd>
              </div>
              <div>
                <dt>Alternate Number</dt>
                <dd><a href={`tel:${PHONE_SECONDARY}`} onClick={trackPhoneClick}>{businessInfo.phone.secondaryFormatted}</a></dd>
              </div>
              <div>
                <dt>WhatsApp</dt>
                <dd><a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer" onClick={trackWhatsAppClick}>Chat with us on WhatsApp</a></dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd>
              </div>
              <div>
                <dt>Our Office</dt>
                <dd>
                  {businessInfo.address.full}
                  <a className="contact-list__sub" href={businessInfo.maps.directionsUrl} target="_blank" rel="noopener noreferrer">Get Directions</a>
                </dd>
              </div>
              <div>
                <dt>Hours</dt>
                <dd>{businessInfo.hours.days}, {businessInfo.hours.time}</dd>
              </div>
              <div>
                <dt>Service Areas</dt>
                <dd>{businessInfo.serviceAreas.join(', ')}</dd>
              </div>
            </dl>
          </div>

          <div id="contact-form" className="form-panel">
            <h2 className="form-panel__title">Send Us a Message</h2>
            <ContactForm formName="contact" submitLabel="Send Message" />
          </div>
        </div>
      </section>

      <section className="section section--flush-top">
        <div className="container">
          <SectionHead title="Find Us" />
          <iframe
            className="contact-map"
            src={businessInfo.maps.embedUrl}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="MM Interiors Location"
          ></iframe>
        </div>
      </section>
    </>
  );
}
