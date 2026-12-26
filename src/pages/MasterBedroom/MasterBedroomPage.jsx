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
 * Master Bedroom
 * URL: /master-bedroom-interiors-hyderabad
 * H1: Master Bedroom Interior Design in Hyderabad
 * CTA: Design My Master Bedroom
 */
export default function MasterBedroomPage() {
  const relatedPages = services.filter(s => ['wardrobes', 'lighting', 'false-ceiling', 'bedroom'].includes(s.id));
  const faqs = getFaqsByCategory('bedroom');

  return (
    <>
      <SEOHead />

      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services' },
          { label: 'Master Bedroom' },
        ]} />
      </div>

      {/* Intro */}
      <PageIntro
        title="Your Personal Retreat, Designed for Comfort"
        image="/images/bedroom/bedroom-2.jpg"
        imageAlt="Master bedroom interior design by MM Interiors Hyderabad"
      >
        <p>The master bedroom is your most personal space. It needs to feel calm, organized and comfortable. Good design means a bed wall that anchors the room, wardrobes that hold everything you own, and lighting that helps you relax.</p>
        <p>We design master bedrooms with attention to storage, vanity placement, bedside access, ceiling height and natural light, so the room works for your daily routine, not just for photographs.</p>
      </PageIntro>

      {/* What We Offer */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Master Bedroom Elements" />
          <div className="features">
            <div className="feature">
              <h3>Bed Wall Design</h3>
              <p>Headboard panelling, side tables integration and wall-mounted lighting for the primary wall.</p>
            </div>
            <div className="feature">
              <h3>Wardrobe Design</h3>
              <p>Full-width wardrobes with dedicated zones for clothing, accessories and seasonal storage.</p>
            </div>
            <div className="feature">
              <h3>Vanity & Dresser</h3>
              <p>Built-in or standalone vanity with mirror, lighting and storage for personal care.</p>
            </div>
            <div className="feature">
              <h3>False Ceiling</h3>
              <p>Bedroom ceiling design with warm lighting, cove lights and AC box integration.</p>
            </div>
            <div className="feature">
              <h3>Lighting Design</h3>
              <p>Ambient, reading and accent lighting layers for different moods and activities.</p>
            </div>
            <div className="feature">
              <h3>Color & Material</h3>
              <p>Warm palettes, soft textures and materials selected for comfort and durability.</p>
            </div>
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <FAQSection faqs={faqs} title="Bedroom Design FAQs" />
      )}

      <RelatedPages title="Explore Related Services" pages={relatedPages} />

      <CTASection
        title="Design Your Master Bedroom"
        description="Share your bedroom dimensions and preferences. Let us create your personal retreat."
        ctaText="Design My Master Bedroom"
      />
    </>
  );
}
