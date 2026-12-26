import SEOHead from '../../components/SEO/SEOHead';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import ContactForm from '../../components/ContactForm/ContactForm';
import '../../components/PageIntro/PageIntro.css';
import '../Contact/ContactPage.css';
import './GetQuotePage.css';

export default function GetQuotePage() {
  return (
    <>
      <SEOHead />
      <div className="container"><Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Get Free Quote' }]} /></div>

      <section className="section page-intro">
        <div className="container contact-layout">
          <div className="contact-layout__info">
            <h1 className="page-intro__title">Get a Free Interior Design Quote</h1>
            <p className="contact-layout__lead">
              Share your requirements and we will get back to you with guidance for your home
              interior project.
            </p>
            <img
              className="quote-image"
              src="/images/bhk/3bhk.jpg"
              alt="3BHK living and dining interior by MM Interiors Hyderabad"
            />
          </div>
          <div className="form-panel">
            <ContactForm formName="get-quote" submitLabel="Request Consultation" />
          </div>
        </div>
      </section>
    </>
  );
}
