import SEOHead from '../../components/SEO/SEOHead';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../components/PageIntro/PageIntro';
import SectionHead from '../../components/SectionHead/SectionHead';
import CTASection from '../../components/CTA/CTASection';
import FAQSection from '../../components/FAQ/FAQSection';
import RelatedPages from '../../components/RelatedPages/RelatedPages';
import { services } from '../../data/services';
import { getFaqsByCategory } from '../../data/faqs';

/**
 * undefined
 * URL: 
 * H1: Interior Plumbing Work in Hyderabad
 * CTA: Discuss Plumbing Scope
 */
export default function PlumbingPage() {
  const relatedPages = services.filter(s => ['bathroom', 'modular-kitchen', 'renovation'].includes(s.id));
  const faqs = getFaqsByCategory('general');

  return (
    <>
      <SEOHead />

      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services' },
          { label: 'Plumbing' },
        ]} />
      </div>

      {/* Intro */}
      <PageIntro
        title="Plumbing Coordination for Your Interior Project"
        image="/images/bathroom/bathroom-1.jpg"
        imageAlt="Plumbing work by MM Interiors Hyderabad"
      >
        <p>Plumbing work in kitchens and bathrooms must be coordinated with interior design. Sink placement, drain positions, water heater locations and waterproofing all happen before cabinet installation.</p>
        <p>We coordinate plumbing requirements with your kitchen and bathroom layouts so everything aligns during execution.</p>
      </PageIntro>

      {/* What We Offer */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Plumbing Coordination" />
          <div className="features">
            <div className="feature">
              <h3>Kitchen Plumbing</h3>
              <p>Sink, dishwasher and water purifier plumbing coordination.</p>
            </div>
            <div className="feature">
              <h3>Bathroom Plumbing</h3>
              <p>Fixture placement, shower, basin and toilet plumbing planning.</p>
            </div>
            <div className="feature">
              <h3>Waterproofing</h3>
              <p>Bathroom and kitchen waterproofing before tile and cabinet work.</p>
            </div>
            <div className="feature">
              <h3>Hot Water</h3>
              <p>Geyser and instant heater point planning for bathrooms and kitchen.</p>
            </div>
            <div className="feature">
              <h3>Drainage</h3>
              <p>Floor drain and waste pipe positioning for proper water flow.</p>
            </div>
            <div className="feature">
              <h3>Washing Area</h3>
              <p>Washing machine plumbing and utility area water connections.</p>
            </div>
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <FAQSection faqs={faqs} title="Plumbing FAQs" />
      )}

      <RelatedPages title="Explore Related Services" pages={relatedPages} />

      <CTASection
        title="Ready for Your Plumbing Project?"
        description="Discuss your plumbing requirements with our team."
        ctaText="Discuss Plumbing Scope"
      />
    </>
  );
}
