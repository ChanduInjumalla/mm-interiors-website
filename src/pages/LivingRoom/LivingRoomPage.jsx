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
 * Living Room
 * URL: /living-room-interiors-hyderabad
 * H1: Living Room Interior Design in Hyderabad
 * CTA: Design My Living Room
 */
export default function LivingRoomPage() {
  const relatedPages = services.filter(s => ['tv-unit', 'false-ceiling', 'dining-room', 'wall-panelling'].includes(s.id));
  const faqs = getFaqsByCategory('living');

  return (
    <>
      <SEOHead />

      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services' },
          { label: 'Living Room' },
        ]} />
      </div>

      {/* Intro */}
      <PageIntro
        title="The Room Your Home Revolves Around"
        image="/images/living-room/living-room-1.jpg"
        imageAlt="Living room interior design by MM Interiors Hyderabad"
      >
        <p>Your living room connects to the dining area, the foyer and often the balcony. It is where your family gathers, where guests sit, and where the first impression of your home is formed.</p>
        <p>We design living rooms that balance visual impact with practical storage. TV units with concealed wiring, seating that suits your family size, ceiling designs that define zones, and lighting that sets the right mood.</p>
      </PageIntro>

      {/* What We Offer */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Living Room Design Elements" />
          <div className="features">
            <div className="feature">
              <h3>TV Unit & Entertainment Wall</h3>
              <p>Complete wall compositions with storage, display shelves, lighting and cable management.</p>
            </div>
            <div className="feature">
              <h3>Seating Layout</h3>
              <p>Sofa placement, accent chairs and side tables planned for conversation and traffic flow.</p>
            </div>
            <div className="feature">
              <h3>False Ceiling & Lighting</h3>
              <p>Ceiling profiles with ambient, accent and task lighting to define zones and mood.</p>
            </div>
            <div className="feature">
              <h3>Storage & Display</h3>
              <p>Wall units, floating shelves, console tables and hidden storage solutions.</p>
            </div>
            <div className="feature">
              <h3>Wall Treatment</h3>
              <p>Feature walls with panelling, wallpaper, paint accents or textured finishes.</p>
            </div>
            <div className="feature">
              <h3>Partition Design</h3>
              <p>Living-dining separators, foyer partitions and open-plan zone definition.</p>
            </div>
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <FAQSection faqs={faqs} title="Living Room Design FAQs" />
      )}

      <RelatedPages title="Explore Related Services" pages={relatedPages} />

      <CTASection
        title="Design Your Living Room"
        description="Discuss your living room dimensions, family needs and design preferences."
        ctaText="Design My Living Room"
      />
    </>
  );
}
