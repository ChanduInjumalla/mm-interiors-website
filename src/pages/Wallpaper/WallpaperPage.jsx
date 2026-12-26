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
 * H1: Wallpaper Installation in Hyderabad
 * CTA: Get Wallpaper Consultation
 */
export default function WallpaperPage() {
  const relatedPages = services.filter(s => ['living-room', 'bedroom', 'wall-panelling', '3d-wall-panels'].includes(s.id));
  const faqs = getFaqsByCategory('general');

  return (
    <>
      <SEOHead />

      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services' },
          { label: 'Wallpaper' },
        ]} />
      </div>

      {/* Intro */}
      <PageIntro
        title="Transform Walls Without Major Construction"
        image="/images/wardrobe/wardrobe-15.jpg"
        imageAlt="Wallpaper design by MM Interiors Hyderabad"
      >
        <p>Wallpaper is one of the fastest ways to transform a room. A feature wall in the bedroom, a textured wallpaper in the living room, or a pattern in the kids room: the options are extensive.</p>
        <p>We help select the right wallpaper type, prepare surfaces properly and install with professional finishing for a clean, lasting result.</p>
      </PageIntro>

      {/* What We Offer */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Wallpaper Services" />
          <div className="features">
            <div className="feature">
              <h3>Design Selection</h3>
              <p>Curated wallpaper options based on room, style and budget.</p>
            </div>
            <div className="feature">
              <h3>Feature Walls</h3>
              <p>Single wall applications that create impact without overwhelming the room.</p>
            </div>
            <div className="feature">
              <h3>Surface Preparation</h3>
              <p>Wall cleaning, putty, primer and preparation for proper wallpaper adhesion.</p>
            </div>
            <div className="feature">
              <h3>Professional Install</h3>
              <p>Expert installation with pattern matching and clean edge finishing.</p>
            </div>
            <div className="feature">
              <h3>Types</h3>
              <p>Vinyl, non-woven, textured, 3D, peel-and-stick and custom print options.</p>
            </div>
            <div className="feature">
              <h3>Maintenance</h3>
              <p>Cleaning and maintenance guidance for long wallpaper life.</p>
            </div>
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <FAQSection faqs={faqs} title="Wallpaper FAQs" />
      )}

      <RelatedPages title="Explore Related Services" pages={relatedPages} />

      <CTASection
        title="Ready for Your Wallpaper Project?"
        description="Discuss your wallpaper requirements with our team."
        ctaText="Get Wallpaper Consultation"
      />
    </>
  );
}
