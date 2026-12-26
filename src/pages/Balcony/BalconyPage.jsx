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
 * URL: /balcony-interiors-hyderabad
 * H1: Balcony Interior Design in Hyderabad
 * CTA: Plan My Balcony
 */
export default function BalconyPage() {
  const relatedPages = services.filter(s => ['living-room', 'furniture', 'flooring'].includes(s.id));
  const faqs = getFaqsByCategory('general');

  return (
    <>
      <SEOHead />

      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services' },
          { label: 'Balcony' },
        ]} />
      </div>

      {/* Intro */}
      <PageIntro
        title="Make Your Balcony a Usable Space"
        image="/images/bhk/apartment.jpg"
        imageAlt="Balcony design by MM Interiors Hyderabad"
        wideImage
      >
        <p>Most apartment balconies end up as storage for unused items. With the right design, a balcony becomes a reading corner, morning coffee spot or small garden.</p>
        <p>We design balcony spaces with weather-appropriate materials, compact seating, planter systems and privacy solutions that make the space genuinely usable.</p>
      </PageIntro>

      {/* What We Offer */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Balcony Design Options" />
          <div className="features">
            <div className="feature">
              <h3>Compact Seating</h3>
              <p>Weather-resistant seating solutions for small balcony spaces.</p>
            </div>
            <div className="feature">
              <h3>Planter Systems</h3>
              <p>Wall-mounted, railing or floor planters for a green balcony.</p>
            </div>
            <div className="feature">
              <h3>Privacy Screens</h3>
              <p>Bamboo, metal or fabric screens for visual privacy from neighbors.</p>
            </div>
            <div className="feature">
              <h3>Flooring</h3>
              <p>Outdoor tiles, wooden deck tiles or artificial grass options.</p>
            </div>
            <div className="feature">
              <h3>Lighting</h3>
              <p>String lights, wall-mounted or solar options for evening ambience.</p>
            </div>
            <div className="feature">
              <h3>Storage</h3>
              <p>Compact cabinets or bench storage for utility items.</p>
            </div>
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <FAQSection faqs={faqs} title="Balcony FAQs" />
      )}

      <RelatedPages title="Explore Related Services" pages={relatedPages} />

      <CTASection
        title="Ready for Your Balcony Project?"
        description="Discuss your balcony design requirements with our team."
        ctaText="Plan My Balcony"
      />
    </>
  );
}
