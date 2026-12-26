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
 * H1: 3D Wall Panel Design in Hyderabad
 * CTA: Explore 3D Panels
 */
export default function WallPanels3DPage() {
  const relatedPages = services.filter(s => ['wall-panelling', 'wallpaper', 'living-room', 'lighting'].includes(s.id));
  const faqs = getFaqsByCategory('general');

  return (
    <>
      <SEOHead />

      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services' },
          { label: '3D Wall Panels' },
        ]} />
      </div>

      {/* Intro */}
      <PageIntro
        title="Textured Walls That Come Alive"
        image="/images/wardrobe/wardrobe-13.jpg"
        imageAlt="3D wall panels by MM Interiors Hyderabad"
      >
        <p>3D wall panels add depth and shadow to flat walls. When combined with accent lighting, they create dramatic visual effects in living rooms, bedrooms and commercial spaces.</p>
        <p>We offer various 3D panel patterns, materials and installation services.</p>
      </PageIntro>

      {/* What We Offer */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead title="3D Panel Options" />
          <div className="features">
            <div className="feature">
              <h3>Pattern Variety</h3>
              <p>Geometric, organic, wave and abstract patterns in multiple materials.</p>
            </div>
            <div className="feature">
              <h3>Material Options</h3>
              <p>PVC, gypsum, MDF, bamboo fiber and GRC panel materials.</p>
            </div>
            <div className="feature">
              <h3>Lighting Integration</h3>
              <p>LED strip or spotlight placement to enhance 3D texture shadows.</p>
            </div>
            <div className="feature">
              <h3>Paint Finish</h3>
              <p>Panels can be painted in any color to match your interior palette.</p>
            </div>
            <div className="feature">
              <h3>Full Wall or Accent</h3>
              <p>Complete wall coverage or selective accent areas based on room design.</p>
            </div>
            <div className="feature">
              <h3>Installation</h3>
              <p>Professional mounting, alignment and edge finishing.</p>
            </div>
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <FAQSection faqs={faqs} title="3D Wall Panels FAQs" />
      )}

      <RelatedPages title="Explore Related Services" pages={relatedPages} />

      <CTASection
        title="Ready for Your 3D Wall Panels Project?"
        description="Discuss your 3d wall panels requirements with our team."
        ctaText="Explore 3D Panels"
      />
    </>
  );
}
