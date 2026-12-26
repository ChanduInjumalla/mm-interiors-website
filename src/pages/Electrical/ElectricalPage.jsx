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
 * H1: Interior Electrical Planning in Hyderabad
 * CTA: Discuss Electrical Scope
 */
export default function ElectricalPage() {
  const relatedPages = services.filter(s => ['lighting', 'false-ceiling', 'renovation'].includes(s.id));
  const faqs = getFaqsByCategory('general');

  return (
    <>
      <SEOHead />

      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services' },
          { label: 'Electrical' },
        ]} />
      </div>

      {/* Intro */}
      <PageIntro
        title="Electrical Planning as Part of Interior Design"
        image="/images/false-ceiling/false-ceiling-3.jpg"
        imageAlt="Electrical work by MM Interiors Hyderabad"
      >
        <p>Electrical planning happens before any interiors are installed. Switch locations, light point positions, TV and data cable routes, AC power points and charging stations all need to be marked before wall work begins.</p>
        <p>We coordinate electrical planning with your interior layout so switches are in the right place, cables are concealed, and power access is convenient.</p>
      </PageIntro>

      {/* What We Offer */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Electrical Planning Services" />
          <div className="features">
            <div className="feature">
              <h3>Switch Locations</h3>
              <p>Switch placement based on furniture layout and daily use patterns.</p>
            </div>
            <div className="feature">
              <h3>Lighting Points</h3>
              <p>Ceiling, wall and under-cabinet light point positions for each room.</p>
            </div>
            <div className="feature">
              <h3>Concealed Wiring</h3>
              <p>Cable channels for TV, internet, speakers and power before wall finishing.</p>
            </div>
            <div className="feature">
              <h3>AC Points</h3>
              <p>Power and drain point planning for split AC units in each room.</p>
            </div>
            <div className="feature">
              <h3>Charging Stations</h3>
              <p>USB outlets and power access near bedside tables, desks and kitchen counters.</p>
            </div>
            <div className="feature">
              <h3>Modular Switches</h3>
              <p>Switch plate selection coordinated with your interior finish.</p>
            </div>
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <FAQSection faqs={faqs} title="Electrical FAQs" />
      )}

      <RelatedPages title="Explore Related Services" pages={relatedPages} />

      <CTASection
        title="Ready for Your Electrical Project?"
        description="Discuss your electrical requirements with our team."
        ctaText="Discuss Electrical Scope"
      />
    </>
  );
}
