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
 * H1: Curtains & Blinds in Hyderabad
 * CTA: Discuss Window Treatments
 */
export default function CurtainsBlindsPage() {
  const relatedPages = services.filter(s => ['living-room', 'bedroom', 'lighting'].includes(s.id));
  const faqs = getFaqsByCategory('general');

  return (
    <>
      <SEOHead />

      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services' },
          { label: 'Curtains & Blinds' },
        ]} />
      </div>

      {/* Intro */}
      <PageIntro
        title="Window Treatments That Complete the Room"
        image="/images/bedroom/bedroom-1.jpg"
        imageAlt="Curtains and blinds by MM Interiors Hyderabad"
      >
        <p>Curtains and blinds control light, add privacy and soften the overall room design. The right window treatment connects with your wall color, furniture and ceiling design.</p>
        <p>We help select fabrics, styles and hardware that complement your interior while managing natural light.</p>
      </PageIntro>

      {/* What We Offer */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Window Treatment Options" />
          <div className="features">
            <div className="feature">
              <h3>Curtains</h3>
              <p>Fabric curtains in sheer, blackout, linen and custom print options.</p>
            </div>
            <div className="feature">
              <h3>Roller Blinds</h3>
              <p>Clean, compact roller blinds for modern interiors and offices.</p>
            </div>
            <div className="feature">
              <h3>Venetian Blinds</h3>
              <p>Wooden or aluminum venetian blinds for light control.</p>
            </div>
            <div className="feature">
              <h3>Roman Blinds</h3>
              <p>Fabric roman shades for an elegant, layered look.</p>
            </div>
            <div className="feature">
              <h3>Track Systems</h3>
              <p>Curtain tracks, rods and motorized systems for smooth operation.</p>
            </div>
            <div className="feature">
              <h3>Measurement & Install</h3>
              <p>Precise measurement and professional installation.</p>
            </div>
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <FAQSection faqs={faqs} title="Curtains & Blinds FAQs" />
      )}

      <RelatedPages title="Explore Related Services" pages={relatedPages} />

      <CTASection
        title="Ready for Your Curtains & Blinds Project?"
        description="Discuss your curtains & blinds requirements with our team."
        ctaText="Discuss Window Treatments"
      />
    </>
  );
}
