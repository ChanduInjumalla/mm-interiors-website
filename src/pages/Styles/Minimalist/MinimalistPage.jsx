import SEOHead from '../../../components/SEO/SEOHead';
import Breadcrumbs from '../../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../../components/PageIntro/PageIntro';
import SectionHead from '../../../components/SectionHead/SectionHead';
import CTASection from '../../../components/CTA/CTASection';
import RelatedPages from '../../../components/RelatedPages/RelatedPages';
import { services } from '../../../data/services';

export default function MinimalistPage() {
  const relatedPages = services.filter(s => ['living-room', 'modular-kitchen', 'bedroom'].includes(s.id));

  return (
    <>
      <SEOHead />
      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Inspiration', path: '/interior-design-inspiration-hyderabad' },
          { label: 'Minimalist' },
        ]} />
      </div>

      <PageIntro
        title="Less, But Better"
        image="/images/bhk/apartment.jpg"
        imageAlt="Minimalist interior design by MM Interiors Hyderabad"
      >
        <p>Minimalist design is not about empty rooms. It is about every element having a clear purpose. Storage is hidden, surfaces are clear, colors are restrained and the architecture speaks for itself.</p>
        <p>Our minimalist projects use built-in furniture, wall-to-wall storage with flush doors, muted palettes and carefully selected lighting.</p>
      </PageIntro>

      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Minimalist Design Elements" />
          <div className="features">
            <div className="feature">
              <h3>Built-In Everything</h3>
              <p>Wardrobes, TV units and storage built into walls for a seamless look.</p>
            </div>
            <div className="feature">
              <h3>Flush Surfaces</h3>
              <p>No visible handles, no protruding elements, clean wall planes.</p>
            </div>
            <div className="feature">
              <h3>Muted Palette</h3>
              <p>Whites, off-whites, light greys and one accent tone.</p>
            </div>
            <div className="feature">
              <h3>Quality Over Quantity</h3>
              <p>Fewer, better pieces of furniture and accessories.</p>
            </div>
            <div className="feature">
              <h3>Empty Space</h3>
              <p>Deliberate use of negative space as a design element.</p>
            </div>
            <div className="feature">
              <h3>Precise Lighting</h3>
              <p>Architectural lighting that defines space without visible fixtures.</p>
            </div>
          </div>
        </div>
      </section>

      <RelatedPages title="Related Services" pages={relatedPages} />

      <CTASection
        title="Interested in Minimalist Design?"
        description="Discuss your design preferences and see how we can bring this style to your home."
        ctaText="Explore Minimal Interiors"
      />
    </>
  );
}
