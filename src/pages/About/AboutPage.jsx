import { Link } from 'react-router-dom';
import SEOHead from '../../components/SEO/SEOHead';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import SectionHead from '../../components/SectionHead/SectionHead';
import PageIntro from '../../components/PageIntro/PageIntro';
import CTASection from '../../components/CTA/CTASection';

/**
 * AboutPage — Trust and company story
 * URL: /about
 * H1: About MM Interiors
 * CTA: Meet the Design Team
 */
export default function AboutPage() {
  return (
    <>
      <SEOHead />

      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'About' },
        ]} />
      </div>

      <PageIntro
        title="Designing Homes in Hyderabad"
        image="/images/bathroom/bathroom-1.jpg"
        imageAlt="Premium bathroom vanity designed by MM Interiors Hyderabad"
      >
        <p>
          MM Interiors is a Hyderabad-based home interior design company. We handle complete home
          interiors, including modular kitchens, wardrobes, living rooms, bedrooms, false ceilings
          and wall treatments, as one coordinated project.
        </p>
        <p>
          Our approach is simple: understand how your family lives, what your home needs, and
          deliver quality design and execution within your budget and timeline. We believe in
          transparent communication, quality materials and reliable workmanship.
        </p>
        <p>
          We specialize in wallpaper installation, 3D wall panels, false ceilings, TV units, modular
          kitchens and complete interior solutions. Operating from Ameenpur, Sangareddy, we serve
          homeowners across Hyderabad including Miyapur, Chandanagar, Kukatpally, Beeramguda,
          Patancheru and Lingampally.
        </p>
      </PageIntro>

      {/* Values */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Our Design Values" />
          <div className="features features--2">
            <div className="feature">
              <h3>Quality Materials</h3>
              <p>We use plywood, laminates, hardware and finishes from reliable brands, selected for durability, not just appearance.</p>
            </div>
            <div className="feature">
              <h3>Transparent Process</h3>
              <p>Clear scope, material details, cost breakdowns and timelines. You know what to expect before work begins.</p>
            </div>
            <div className="feature">
              <h3>Design Integrity</h3>
              <p>Every room is designed to serve a real purpose, not just to look good in photos. Function and beauty together.</p>
            </div>
            <div className="feature">
              <h3>End-to-End Execution</h3>
              <p>One team handles design, manufacturing, site work, installations and quality checks. No fragmented vendor coordination.</p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="section">
        <div className="container text-row">
          <h2>What We Do</h2>
          <div className="text-row__body">
            <p>
              From individual rooms to complete homes, we offer a full range of interior design
              services in Hyderabad.
            </p>
            <div className="button-row">
              <Link to="/services" className="btn btn--primary">Explore Our Services</Link>
              <Link to="/interior-design-projects" className="btn btn--secondary">View Projects</Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Want to Work With Us?"
        description="Start with a conversation. Share your requirements, and we will guide you through the next steps."
        ctaText="Contact Us"
        ctaLink="/contact"
      />
    </>
  );
}
