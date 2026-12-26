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
 * H1: Wall Panelling Design in Hyderabad
 * CTA: Plan My Feature Wall
 */
export default function WallPanellingPage() {
  const relatedPages = services.filter(s => ['tv-unit', 'living-room', 'bedroom', 'wallpaper'].includes(s.id));
  const faqs = getFaqsByCategory('general');

  return (
    <>
      <SEOHead />

      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services' },
          { label: 'Wall Panelling' },
        ]} />
      </div>

      {/* Intro */}
      <PageIntro
        title="Feature Walls That Anchor Your Room"
        image="/images/wardrobe/wardrobe-12.jpg"
        imageAlt="Wall panelling design by MM Interiors Hyderabad"
      >
        <p>Wall panelling adds depth and character to living rooms, bedrooms and dining areas. Fluted panels, wooden textures and stone-look finishes create focal points without overwhelming the space.</p>
        <p>We help you select the right panel material, pattern and placement for your room.</p>
      </PageIntro>

      {/* What We Offer */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Panel Options" />
          <div className="features">
            <div className="feature">
              <h3>Fluted Panels</h3>
              <p>Vertical grooved panels in MDF, WPC or PVC for modern feature walls.</p>
            </div>
            <div className="feature">
              <h3>Wood-Look Panels</h3>
              <p>Laminate or veneer panels that replicate wood grain without solid wood cost.</p>
            </div>
            <div className="feature">
              <h3>Stone-Look Panels</h3>
              <p>Textured panels that simulate stone or concrete finishes.</p>
            </div>
            <div className="feature">
              <h3>PVC/WPC Panels</h3>
              <p>Moisture-resistant panels suitable for bathrooms and kitchen areas.</p>
            </div>
            <div className="feature">
              <h3>Backlit Panels</h3>
              <p>Panels with integrated LED backlighting for dramatic effect.</p>
            </div>
            <div className="feature">
              <h3>Installation</h3>
              <p>Professional installation with proper framing and finishing.</p>
            </div>
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <FAQSection faqs={faqs} title="Wall Panelling FAQs" />
      )}

      <RelatedPages title="Explore Related Services" pages={relatedPages} />

      <CTASection
        title="Ready for Your Wall Panelling Project?"
        description="Discuss your wall panelling requirements with our team."
        ctaText="Plan My Feature Wall"
      />
    </>
  );
}
