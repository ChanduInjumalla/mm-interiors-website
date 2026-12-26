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
 * URL: /pooja-room-interiors-hyderabad
 * H1: Pooja Room Interior Design in Hyderabad
 * CTA: Plan My Pooja Space
 */
export default function PoojaRoomPage() {
  const relatedPages = services.filter(s => ['living-room', 'foyer', 'lighting'].includes(s.id));
  const faqs = getFaqsByCategory('general');

  return (
    <>
      <SEOHead />

      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services' },
          { label: 'Pooja Room' },
        ]} />
      </div>

      {/* Intro */}
      <PageIntro
        title="Sacred Spaces, Thoughtfully Designed"
        image="/images/pooja-room/pooja-1.jpg"
        imageAlt="Pooja room interior design by MM Interiors Hyderabad"
      >
        <p>A pooja space in your home can range from a compact wall unit to a dedicated room. The design should reflect your traditions while fitting naturally into your home layout.</p>
        <p>We design pooja spaces with appropriate materials (solid wood, veneer, jaali panels) and lighting that creates a calm, respectful atmosphere.</p>
      </PageIntro>

      {/* What We Offer */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Pooja Room Options" />
          <div className="features">
            <div className="feature">
              <h3>Wall-Mounted Units</h3>
              <p>Compact pooja units for apartments with limited space.</p>
            </div>
            <div className="feature">
              <h3>Dedicated Pooja Room</h3>
              <p>Full room design with storage, seating and ventilation.</p>
            </div>
            <div className="feature">
              <h3>Jaali & Panel Work</h3>
              <p>Traditional jaali patterns in MDF, wood or acrylic.</p>
            </div>
            <div className="feature">
              <h3>Lighting</h3>
              <p>Warm, focused lighting to create a calm atmosphere.</p>
            </div>
            <div className="feature">
              <h3>Storage</h3>
              <p>Drawers and shelves for pooja items, oils and accessories.</p>
            </div>
            <div className="feature">
              <h3>Material Selection</h3>
              <p>Solid wood, veneer, brass accents and traditional finishes.</p>
            </div>
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <FAQSection faqs={faqs} title="Pooja Room FAQs" />
      )}

      <RelatedPages title="Explore Related Services" pages={relatedPages} />

      <CTASection
        title="Ready for Your Pooja Room Project?"
        description="Discuss your pooja room design requirements with our team."
        ctaText="Plan My Pooja Space"
      />
    </>
  );
}
