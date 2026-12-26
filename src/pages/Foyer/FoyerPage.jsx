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
 * URL: /foyer-design-hyderabad
 * H1: Foyer Design in Hyderabad
 * CTA: Design My Entrance
 */
export default function FoyerPage() {
  const relatedPages = services.filter(s => ['living-room', 'furniture', 'lighting'].includes(s.id));
  const faqs = getFaqsByCategory('general');

  return (
    <>
      <SEOHead />

      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services' },
          { label: 'Foyer' },
        ]} />
      </div>

      {/* Intro */}
      <PageIntro
        title="First Impressions Start at the Door"
        image="/images/wardrobe/wardrobe-16.jpg"
        imageAlt="Foyer design by MM Interiors Hyderabad"
      >
        <p>The foyer is the first space anyone sees when they enter your home. It sets the tone for the entire interior. Good foyer design combines shoe storage, a console, mirror and lighting in a compact space.</p>
        <p>We design foyers that are functional, with shoes stored, keys placed and bags hung, while looking elegant and connected to the living area beyond.</p>
      </PageIntro>

      {/* What We Offer */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Foyer Design Elements" />
          <div className="features">
            <div className="feature">
              <h3>Shoe Storage</h3>
              <p>Hidden or semi-open shoe units with ventilation for daily and guest footwear.</p>
            </div>
            <div className="feature">
              <h3>Console Table</h3>
              <p>Decorative surface for keys, artwork and personal items at the entrance.</p>
            </div>
            <div className="feature">
              <h3>Mirror Design</h3>
              <p>Statement mirror or mirror panelling that opens up the entrance visually.</p>
            </div>
            <div className="feature">
              <h3>Lighting</h3>
              <p>Pendant, spotlight or wall sconces for a welcoming entrance atmosphere.</p>
            </div>
            <div className="feature">
              <h3>Partition</h3>
              <p>Privacy screens between the entrance and living room for open-plan layouts.</p>
            </div>
            <div className="feature">
              <h3>Flooring Accent</h3>
              <p>Entrance flooring or mat area differentiated from the rest of the home.</p>
            </div>
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <FAQSection faqs={faqs} title="Foyer FAQs" />
      )}

      <RelatedPages title="Explore Related Services" pages={relatedPages} />

      <CTASection
        title="Ready for Your Foyer Project?"
        description="Discuss your foyer design requirements with our team."
        ctaText="Design My Entrance"
      />
    </>
  );
}
