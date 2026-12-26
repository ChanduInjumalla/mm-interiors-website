import SEOHead from '../../../components/SEO/SEOHead';
import Breadcrumbs from '../../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../../components/PageIntro/PageIntro';
import SectionHead from '../../../components/SectionHead/SectionHead';
import CTASection from '../../../components/CTA/CTASection';
import RelatedPages from '../../../components/RelatedPages/RelatedPages';
import { services } from '../../../data/services';

export default function ModernPage() {
  const relatedPages = services.filter(s => ['living-room', 'modular-kitchen', 'bedroom'].includes(s.id));

  return (
    <>
      <SEOHead />
      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Inspiration', path: '/interior-design-inspiration-hyderabad' },
          { label: 'Modern' },
        ]} />
      </div>

      <PageIntro
        title="Clean Lines and Smart Function"
        image="/images/tv-unit/tv-unit-2.jpg"
        imageAlt="Modern interior design by MM Interiors Hyderabad"
      >
        <p>Modern interior design is about clean geometry, neutral-with-accent color palettes, hidden storage and minimal ornamentation. The design speaks through materials, proportions and light, not decoration.</p>
        <p>Our modern projects use handleless kitchens, flush ceiling profiles, concealed lighting and furniture with clean silhouettes.</p>
      </PageIntro>

      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Modern Design Elements" />
          <div className="features">
            <div className="feature">
              <h3>Clean Geometry</h3>
              <p>Straight lines, flat surfaces and minimal curves create visual calm.</p>
            </div>
            <div className="feature">
              <h3>Hidden Storage</h3>
              <p>Push-to-open mechanisms, integrated handles and concealed cabinets.</p>
            </div>
            <div className="feature">
              <h3>Neutral Palette</h3>
              <p>White, grey, beige and charcoal with one or two accent colors.</p>
            </div>
            <div className="feature">
              <h3>Quality Materials</h3>
              <p>Laminates, acrylics, lacquers and engineered surfaces.</p>
            </div>
            <div className="feature">
              <h3>Minimal Decoration</h3>
              <p>Selected artwork, plants and objects, not cluttered walls.</p>
            </div>
            <div className="feature">
              <h3>Integrated Lighting</h3>
              <p>Profile lights, strip LEDs and concealed ceiling lighting.</p>
            </div>
          </div>
        </div>
      </section>

      <RelatedPages title="Related Services" pages={relatedPages} />

      <CTASection
        title="Interested in Modern Design?"
        description="Discuss your design preferences and see how we can bring this style to your home."
        ctaText="Explore Modern Projects"
      />
    </>
  );
}
