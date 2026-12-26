import SEOHead from '../../../components/SEO/SEOHead';
import Breadcrumbs from '../../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../../components/PageIntro/PageIntro';
import SectionHead from '../../../components/SectionHead/SectionHead';
import CTASection from '../../../components/CTA/CTASection';
import RelatedPages from '../../../components/RelatedPages/RelatedPages';
import { services } from '../../../data/services';

export default function LuxuryPage() {
  const relatedPages = services.filter(s => ['living-room', 'modular-kitchen', 'bedroom'].includes(s.id));

  return (
    <>
      <SEOHead />
      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Inspiration', path: '/interior-design-inspiration-hyderabad' },
          { label: 'Luxury' },
        ]} />
      </div>

      <PageIntro
        title="When Every Detail Matters"
        image="/images/bhk/4bhk-villa.jpg"
        imageAlt="Luxury interior design by MM Interiors Hyderabad"
      >
        <p>Luxury interior design is defined by material quality, custom craftsmanship, attention to detail and generous proportions. It is not about spending more; it is about spending well on materials and workmanship that you can see and feel.</p>
        <p>Our luxury projects use premium hardware, custom-made furniture, detailed ceiling work, layered lighting and materials selected for both beauty and durability.</p>
      </PageIntro>

      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Premium Design Elements" />
          <div className="features">
            <div className="feature">
              <h3>Premium Materials</h3>
              <p>Solid surfaces, imported hardware, natural stone and premium veneers.</p>
            </div>
            <div className="feature">
              <h3>Custom Furniture</h3>
              <p>Bespoke sofas, dining tables, consoles and storage pieces.</p>
            </div>
            <div className="feature">
              <h3>Detailed Ceiling</h3>
              <p>Multi-layer false ceilings with integrated lighting and AC.</p>
            </div>
            <div className="feature">
              <h3>Layered Lighting</h3>
              <p>Multiple lighting layers with dimming, scenes and automation.</p>
            </div>
            <div className="feature">
              <h3>Statement Pieces</h3>
              <p>Designer pendant lights, artwork and curated accessories.</p>
            </div>
            <div className="feature">
              <h3>Quality Hardware</h3>
              <p>Blum, Hettich or equivalent premium kitchen and wardrobe hardware.</p>
            </div>
          </div>
        </div>
      </section>

      <RelatedPages title="Related Services" pages={relatedPages} />

      <CTASection
        title="Interested in Luxury Design?"
        description="Discuss your design preferences and see how we can bring this style to your home."
        ctaText="Plan a Premium Home"
      />
    </>
  );
}
