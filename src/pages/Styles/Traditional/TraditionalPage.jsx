import SEOHead from '../../../components/SEO/SEOHead';
import Breadcrumbs from '../../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../../components/PageIntro/PageIntro';
import SectionHead from '../../../components/SectionHead/SectionHead';
import CTASection from '../../../components/CTA/CTASection';
import RelatedPages from '../../../components/RelatedPages/RelatedPages';
import { services } from '../../../data/services';

export default function TraditionalPage() {
  const relatedPages = services.filter(s => ['living-room', 'modular-kitchen', 'bedroom'].includes(s.id));

  return (
    <>
      <SEOHead />
      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Inspiration', path: '/interior-design-inspiration-hyderabad' },
          { label: 'Traditional' },
        ]} />
      </div>

      <PageIntro
        title="Indian Design with Modern Comfort"
        image="/images/pooja-room/pooja-2.jpg"
        imageAlt="Traditional interior design by MM Interiors Hyderabad"
      >
        <p>Traditional Indian interiors celebrate wood craftsmanship, warm colors, brass details and cultural elements like pooja rooms, jaali patterns and carved motifs. When combined with modern materials and storage systems, they create homes that honor tradition while offering contemporary comfort.</p>
        <p>Our traditional projects use solid wood finishes, carved details, warm lighting and dedicated pooja spaces designed with respect for cultural requirements.</p>
      </PageIntro>

      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Traditional Design Elements" />
          <div className="features">
            <div className="feature">
              <h3>Wood & Veneer</h3>
              <p>Rich wood tones in solid, veneer and laminate finishes.</p>
            </div>
            <div className="feature">
              <h3>Jaali Patterns</h3>
              <p>Carved or CNC-cut jaali panels for pooja rooms, partitions and doors.</p>
            </div>
            <div className="feature">
              <h3>Brass & Metal</h3>
              <p>Brass handles, decorative elements and light fixtures.</p>
            </div>
            <div className="feature">
              <h3>Warm Colors</h3>
              <p>Maroon, gold, cream and earthy tones.</p>
            </div>
            <div className="feature">
              <h3>Pooja Room</h3>
              <p>Dedicated pooja space with traditional materials and lighting.</p>
            </div>
            <div className="feature">
              <h3>Carved Details</h3>
              <p>Pillar accents, door frames and furniture with carved motifs.</p>
            </div>
          </div>
        </div>
      </section>

      <RelatedPages title="Related Services" pages={relatedPages} />

      <CTASection
        title="Interested in Traditional Design?"
        description="Discuss your design preferences and see how we can bring this style to your home."
        ctaText="Discuss Traditional Design"
      />
    </>
  );
}
