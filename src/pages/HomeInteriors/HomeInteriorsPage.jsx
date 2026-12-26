import SEOHead from '../../components/SEO/SEOHead';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import ServiceCard from '../../components/ServiceCard/ServiceCard';
import PageIntro from '../../components/PageIntro/PageIntro';
import SectionHead from '../../components/SectionHead/SectionHead';
import CTASection from '../../components/CTA/CTASection';
import FAQSection from '../../components/FAQ/FAQSection';
import RelatedPages from '../../components/RelatedPages/RelatedPages';
import { services, bhkTypes } from '../../data/services';

/**
 * HomeInteriorsPage — Primary commercial pillar
 * URL: /home-interiors-hyderabad
 * H1: Full Home Interior Design in Hyderabad
 * CTA: Plan My Complete Home
 */
export default function HomeInteriorsPage() {
  const relatedPages = [
    ...services.filter(s => ['modular-kitchen', 'wardrobes', 'living-room', 'bedroom', 'false-ceiling'].includes(s.id)),
  ];

  return (
    <>
      <SEOHead />

      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Full Home Interiors' },
        ]} />
      </div>

      <PageIntro
        title="Why Choose Full Home Interiors?"
        image="/images/full-home-interior.jpg"
        imageAlt="Complete full home interior design by MM Interiors Hyderabad"
        wideImage
      >
        <p>
          When you design your entire home as one project, every room connects. 
          The kitchen flows into the dining, the living room complements the bedrooms, 
          and the ceiling design ties everything together. This is not possible when you 
          design rooms separately with different vendors.
        </p>
        <p>
          Full home interiors also mean better material procurement, consistent quality, 
          a single point of coordination, and a smoother timeline.
        </p>
        <h3>What's Included</h3>
        <ul className="rule-list">
          <li>Modular kitchen with countertop and backsplash</li>
          <li>Wardrobes for all bedrooms</li>
          <li>TV unit and entertainment wall</li>
          <li>False ceiling and lighting design</li>
          <li>Wall finishes and paint</li>
          <li>Pooja unit or room (where applicable)</li>
          <li>Shoe rack, crockery unit and storage solutions</li>
          <li>Electrical and plumbing coordination</li>
        </ul>
      </PageIntro>

      {/* BHK Options */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Interiors for Every Home Type" />
          <div className="grid grid--3">
            {bhkTypes.slice(0, 3).map(bhk => (
              <ServiceCard key={bhk.id} service={bhk} wide />
            ))}
          </div>
        </div>
      </section>

      <RelatedPages title="Rooms We Design" pages={relatedPages} />

      <CTASection
        title="Plan Your Complete Home"
        description="Discuss your home layout, requirements and budget with us. We will help you plan every room."
        ctaText="Plan My Complete Home"
      />
    </>
  );
}
