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
 * H1: Interior Wall Finishes in Hyderabad
 * CTA: Discuss Wall Finishes
 */
export default function WallFinishesPage() {
  const relatedPages = services.filter(s => ['wallpaper', 'wall-panelling', 'living-room'].includes(s.id));
  const faqs = getFaqsByCategory('general');

  return (
    <>
      <SEOHead />

      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services' },
          { label: 'Wall Finishes' },
        ]} />
      </div>

      {/* Intro */}
      <PageIntro
        title="The Right Finish for Every Wall"
        image="/images/wardrobe/wardrobe-14.jpg"
        imageAlt="Wall finishes by MM Interiors Hyderabad"
      >
        <p>Walls cover the largest surface area in your home. The paint color, texture and finish you choose affects how every room feels. Accent walls, two-tone designs and textured paints can add depth without expensive materials.</p>
        <p>We plan wall finishes as part of the overall interior design, coordinating colors with furniture, flooring, ceiling and lighting.</p>
      </PageIntro>

      {/* What We Offer */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Wall Finish Options" />
          <div className="features">
            <div className="feature">
              <h3>Color Planning</h3>
              <p>Room-by-room color palette selection coordinated with materials and lighting.</p>
            </div>
            <div className="feature">
              <h3>Accent Walls</h3>
              <p>Feature walls in contrasting colors, textures or special paint finishes.</p>
            </div>
            <div className="feature">
              <h3>Texture Paint</h3>
              <p>Rolltex, spatula, stucco and custom texture finishes for depth.</p>
            </div>
            <div className="feature">
              <h3>Surface Preparation</h3>
              <p>Putty, primer and preparation for a smooth, lasting paint finish.</p>
            </div>
            <div className="feature">
              <h3>Special Finishes</h3>
              <p>Metallic, matte, satin, eggshell and special effect paint options.</p>
            </div>
            <div className="feature">
              <h3>Maintenance</h3>
              <p>Washable and stain-resistant paint options for high-use areas.</p>
            </div>
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <FAQSection faqs={faqs} title="Wall Finishes FAQs" />
      )}

      <RelatedPages title="Explore Related Services" pages={relatedPages} />

      <CTASection
        title="Ready for Your Wall Finishes Project?"
        description="Discuss your wall finishes requirements with our team."
        ctaText="Discuss Wall Finishes"
      />
    </>
  );
}
