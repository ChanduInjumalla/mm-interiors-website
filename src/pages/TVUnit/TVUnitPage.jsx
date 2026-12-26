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
 * URL: /tv-unit-design-hyderabad
 * H1: TV Unit Design in Hyderabad
 * CTA: Design My TV Wall
 */
export default function TVUnitPage() {
  const relatedPages = services.filter(s => ['living-room', 'wall-panelling', 'lighting'].includes(s.id));
  const faqs = getFaqsByCategory('general');

  return (
    <>
      <SEOHead />

      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services' },
          { label: 'TV Unit' },
        ]} />
      </div>

      {/* Intro */}
      <PageIntro
        title="Your Living Room's Main Wall"
        image="/images/tv-unit/tv-unit-1.jpg"
        imageAlt="TV unit design by MM Interiors Hyderabad"
      >
        <p>The TV wall is the focal point of most living rooms. A well-designed TV unit combines the television, storage, display shelves, wall treatment and lighting into one clean composition.</p>
        <p>We design TV walls that hide cables, integrate sound systems, provide open and closed storage, and create a feature wall that anchors your living room design.</p>
      </PageIntro>

      {/* What We Offer */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead title="TV Wall Design Options" />
          <div className="features">
            <div className="feature">
              <h3>Wall-to-Wall Units</h3>
              <p>Full wall TV units with upper and lower storage, display niches and integrated lighting.</p>
            </div>
            <div className="feature">
              <h3>Floating Units</h3>
              <p>Wall-mounted floating TV consoles for a clean, modern look.</p>
            </div>
            <div className="feature">
              <h3>Back Panel Design</h3>
              <p>TV back panel in veneer, laminate, PU or wall panelling for a feature wall effect.</p>
            </div>
            <div className="feature">
              <h3>Cable Management</h3>
              <p>Concealed channels for power, HDMI, internet and speaker cables.</p>
            </div>
            <div className="feature">
              <h3>Storage Integration</h3>
              <p>Closed cabinets for devices, open shelves for display and drawers for accessories.</p>
            </div>
            <div className="feature">
              <h3>Lighting</h3>
              <p>Backlit panels, shelf lighting and ambient lighting integrated into the TV wall.</p>
            </div>
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <FAQSection faqs={faqs} title="TV Unit FAQs" />
      )}

      <RelatedPages title="Explore Related Services" pages={relatedPages} />

      <CTASection
        title="Ready for Your TV Unit Project?"
        description="Discuss your tv unit design requirements with our team."
        ctaText="Design My TV Wall"
      />
    </>
  );
}
