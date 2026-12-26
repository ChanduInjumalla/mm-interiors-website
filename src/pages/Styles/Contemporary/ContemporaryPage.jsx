import SEOHead from '../../../components/SEO/SEOHead';
import Breadcrumbs from '../../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../../components/PageIntro/PageIntro';
import SectionHead from '../../../components/SectionHead/SectionHead';
import CTASection from '../../../components/CTA/CTASection';
import RelatedPages from '../../../components/RelatedPages/RelatedPages';
import { services } from '../../../data/services';

export default function ContemporaryPage() {
  const relatedPages = services.filter(s => ['living-room', 'modular-kitchen', 'bedroom'].includes(s.id));

  return (
    <>
      <SEOHead />
      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Inspiration', path: '/interior-design-inspiration-hyderabad' },
          { label: 'Contemporary' },
        ]} />
      </div>

      <PageIntro
        title="Current Design, Timeless Appeal"
        image="/images/tv-unit/tv-unit-1.jpg"
        imageAlt="Contemporary interior design by MM Interiors Hyderabad"
      >
        <p>Contemporary design borrows from multiple styles while remaining current. It combines warm materials with clean forms, uses texture for interest and embraces natural light.</p>
        <p>Our contemporary projects blend wood-look finishes with modern layouts, use statement lighting and create spaces that feel both current and comfortable.</p>
      </PageIntro>

      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Contemporary Design Elements" />
          <div className="features">
            <div className="feature">
              <h3>Mixed Materials</h3>
              <p>Wood, metal, glass and fabric combined in one design.</p>
            </div>
            <div className="feature">
              <h3>Warm Tones</h3>
              <p>Earth tones, warm whites and natural material colors.</p>
            </div>
            <div className="feature">
              <h3>Statement Pieces</h3>
              <p>One or two focal elements that define each room.</p>
            </div>
            <div className="feature">
              <h3>Textural Interest</h3>
              <p>Fluted panels, textured paint and fabric upholstery for depth.</p>
            </div>
            <div className="feature">
              <h3>Open Layouts</h3>
              <p>Connected living, dining and kitchen with visual flow.</p>
            </div>
            <div className="feature">
              <h3>Natural Light</h3>
              <p>Maximizing natural light with window treatments and reflective surfaces.</p>
            </div>
          </div>
        </div>
      </section>

      <RelatedPages title="Related Services" pages={relatedPages} />

      <CTASection
        title="Interested in Contemporary Design?"
        description="Discuss your design preferences and see how we can bring this style to your home."
        ctaText="Explore Contemporary Projects"
      />
    </>
  );
}
