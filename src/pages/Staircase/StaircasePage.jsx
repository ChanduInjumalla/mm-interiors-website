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
 * URL: /staircase-interiors-hyderabad
 * H1: Staircase Interior Design in Hyderabad
 * CTA: Discuss Staircase Design
 */
export default function StaircasePage() {
  const relatedPages = services.filter(s => ['wall-panelling', 'lighting', 'flooring'].includes(s.id));
  const faqs = getFaqsByCategory('general');

  return (
    <>
      <SEOHead />

      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services' },
          { label: 'Staircase' },
        ]} />
      </div>

      {/* Intro */}
      <PageIntro
        title="Staircases as Design Features"
        image="/images/bhk/duplex.jpg"
        imageAlt="Staircase design by MM Interiors Hyderabad"
        wideImage
      >
        <p>In villas and duplexes, the staircase is a major visual element. The wall alongside it, the railing material, the lighting under and above all contribute to your home character.</p>
        <p>We design staircase areas with wall treatments, under-stair storage, railing upgrades and lighting that turn a functional element into a design feature.</p>
      </PageIntro>

      {/* What We Offer */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Staircase Design Elements" />
          <div className="features">
            <div className="feature">
              <h3>Wall Treatment</h3>
              <p>Gallery walls, panelling, textured paint or wallpaper alongside the staircase.</p>
            </div>
            <div className="feature">
              <h3>Railing Design</h3>
              <p>Glass, metal, wooden or combination railings for safety and style.</p>
            </div>
            <div className="feature">
              <h3>Under-Stair Storage</h3>
              <p>Cabinets, bookshelves or display units utilizing under-stair space.</p>
            </div>
            <div className="feature">
              <h3>Lighting</h3>
              <p>Step lights, wall sconces, pendant lights or concealed lighting along the staircase.</p>
            </div>
            <div className="feature">
              <h3>Flooring</h3>
              <p>Staircase tread material and nosing coordination with home flooring.</p>
            </div>
            <div className="feature">
              <h3>Landing Design</h3>
              <p>Landing areas designed as transition zones between floors.</p>
            </div>
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <FAQSection faqs={faqs} title="Staircase FAQs" />
      )}

      <RelatedPages title="Explore Related Services" pages={relatedPages} />

      <CTASection
        title="Ready for Your Staircase Project?"
        description="Discuss your staircase design requirements with our team."
        ctaText="Discuss Staircase Design"
      />
    </>
  );
}
