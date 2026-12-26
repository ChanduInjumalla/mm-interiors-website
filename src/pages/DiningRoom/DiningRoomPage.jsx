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
 * URL: /dining-room-interiors-hyderabad
 * H1: Dining Room Interior Design in Hyderabad
 * CTA: Design My Dining Area
 */
export default function DiningRoomPage() {
  const relatedPages = services.filter(s => ['modular-kitchen', 'living-room', 'lighting', 'wall-panelling'].includes(s.id));
  const faqs = getFaqsByCategory('general');

  return (
    <>
      <SEOHead />

      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services' },
          { label: 'Dining Room' },
        ]} />
      </div>

      {/* Intro */}
      <PageIntro
        title="Where Your Family Gathers to Eat"
        image="/images/living-room/living-room-2.jpg"
        imageAlt="Dining room interior by MM Interiors Hyderabad"
      >
        <p>The dining area connects your kitchen to your living room. Whether it is a separate dining room or an open-plan zone, the design should accommodate your family comfortably.</p>
        <p>We plan dining areas with the right table size, crockery storage, pendant lighting and wall treatments that make meals feel special every day.</p>
      </PageIntro>

      {/* What We Offer */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Dining Area Design" />
          <div className="features">
            <div className="feature">
              <h3>Table Zone Planning</h3>
              <p>Table size and placement based on family size and room dimensions.</p>
            </div>
            <div className="feature">
              <h3>Crockery Unit</h3>
              <p>Display and storage unit for crockery, glasses and dining accessories.</p>
            </div>
            <div className="feature">
              <h3>Pendant Lighting</h3>
              <p>Statement lighting over the dining table to define the zone.</p>
            </div>
            <div className="feature">
              <h3>Wall Treatment</h3>
              <p>Accent wall with panelling, wallpaper or paint behind the dining area.</p>
            </div>
            <div className="feature">
              <h3>Bar Unit</h3>
              <p>Optional bar counter or display for homes that entertain regularly.</p>
            </div>
            <div className="feature">
              <h3>Kitchen Connection</h3>
              <p>Pass-through, breakfast counter or partition design with the kitchen.</p>
            </div>
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <FAQSection faqs={faqs} title="Dining Room FAQs" />
      )}

      <RelatedPages title="Explore Related Services" pages={relatedPages} />

      <CTASection
        title="Ready for Your Dining Room Project?"
        description="Discuss your dining room design requirements with our team."
        ctaText="Design My Dining Area"
      />
    </>
  );
}
