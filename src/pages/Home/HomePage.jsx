import { Link } from 'react-router-dom';
import SEOHead from '../../components/SEO/SEOHead';
import HeroSection from '../../components/Hero/HeroSection';
import CTASection from '../../components/CTA/CTASection';
import ConsultationPopup from '../../components/ConsultationPopup/ConsultationPopup';
import FAQSection from '../../components/FAQ/FAQSection';
import ReelFan from '../../components/ReelFan/ReelFan';
import SectionHead from '../../components/SectionHead/SectionHead';
import ServiceCard from '../../components/ServiceCard/ServiceCard';
import { getHomepageServices, bhkTypes } from '../../data/services';
import { getHomepageFaqs } from '../../data/faqs';
import { trackCTAClick } from '../../utils/analytics';
import './HomePage.css';

const HERO_ROOMS = [
  { name: 'Living Room', image: '/images/hero-home.jpg' },
  { name: 'Kitchen', image: '/images/kitchen/kitchen-1.jpg' },
  { name: 'Bedroom', image: '/images/bedroom/bedroom-1.jpg' },
  { name: 'Pooja Room', image: '/images/pooja-room/pooja-1.jpg' },
];

const TRUST_POINTS = [
  { value: 'Hyderabad', label: 'Based & Operating' },
  { value: 'End-to-End', label: 'Design & Execution' },
  { value: 'Complete', label: 'Home Interiors' },
  { value: 'Quality', label: 'Materials & Workmanship' },
];

const PROCESS_STEPS = [
  { title: 'Consultation', desc: 'Discuss your requirements, space, budget and timeline. We visit your home to understand the scope.' },
  { title: 'Design & Planning', desc: 'We create layouts, material selections and detailed scope. You review and approve before work begins.' },
  { title: 'Execution', desc: 'Our team handles manufacturing, site work, installations, quality checks and coordination.' },
  { title: 'Handover', desc: 'Final inspection, touch-ups and handover of your completed home interiors.' },
];

/**
 * HomePage: primary local entry page.
 * Hero, trust strip, full-home feature, services, process,
 * Instagram videos, home types,
 * cost guidance, service area, FAQ, consultation.
 */
export default function HomePage() {
  const services = getHomepageServices();
  const faqs = getHomepageFaqs();
  return (
    <>
      <SEOHead />
      <ConsultationPopup />

      {/* Hero */}
      <HeroSection
        h1={<>Your Hyderabad <br />Home. <span>Designed, Built, Delivered.</span></>}
        description="End-to-end home interiors without the hassle."
        ctaText="Book Free Consultation"
        ctaLink="/get-free-quote"
        secondaryCtaText="View Our Work"
        secondaryCtaLink="/gallery"
        imageAlt="Complete home interior design project by MM Interiors in Hyderabad"
        imageSrc="/images/hero-home.jpg"
        showConsultationCard={true}
        rooms={HERO_ROOMS}
      />

      {/* Trust strip */}
      <section className="trust-bar">
        <div className="container trust-bar__inner">
          {TRUST_POINTS.map((point) => (
            <div key={point.value} className="trust-bar__item">
              <div className="trust-bar__value">{point.value}</div>
              <div className="trust-bar__label">{point.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Full home interiors */}
      <section className="section">
        <div className="container home-feature">
          <img
            className="home-feature__image"
            src="/images/full-home-interior.jpg"
            alt="Complete luxury open-plan living and dining home interior design by MM Interiors Hyderabad"
            loading="lazy"
          />
          <div className="home-feature__body">
            <h2>Full Home Interior Design</h2>
            <p className="home-feature__text">
              We design every room in your home as one coordinated project: kitchen, wardrobes,
              living room, bedrooms, ceilings, lighting, TV unit and more. This ensures design
              consistency, better material procurement and smoother execution.
            </p>
            <ul className="rule-list">
              <li>Modular Kitchen</li>
              <li>Wardrobes & Storage</li>
              <li>Living Room & TV Unit</li>
              <li>Master Bedroom</li>
              <li>Kids Room</li>
              <li>False Ceiling & Lighting</li>
              <li>Pooja Room</li>
              <li>Wall Finishes</li>
            </ul>
            <div className="button-row">
              <Link
                to="/home-interiors-hyderabad"
                className="btn btn--primary"
                onClick={() => trackCTAClick('Plan My Complete Home')}
              >
                Plan My Complete Home
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section section--flush-top">
        <div className="container">
          <SectionHead
            title="Interior Design Services in Hyderabad"
            description="From individual rooms to complete homes, explore the services we offer."
            linkText="View All Services"
            linkTo="/services"
          />
          <div className="plan">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead
            title="How Your Interior Project Works"
            description="A clear, step-by-step approach from consultation to handover."
            linkText="Learn More About Our Process"
            linkTo="/interior-design-process-hyderabad"
          />
          <ol className="features features--4">
            {PROCESS_STEPS.map((step, index) => (
              <li key={step.title} className="feature">
                <span className="feature__step">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Newest Instagram videos */}
      <ReelFan
        title="Latest Videos From Our Projects"
        description="See our newest homes and finishes, straight from our Instagram."
        account="the.mminteriors"
      />

      {/* Home types */}
      <section className="section">
        <div className="container">
          <SectionHead
            title="Interiors for Every Home"
            description="Whether you have a 2BHK apartment or a 4BHK villa, we design for your home type."
          />
          <div className="grid grid--3">
            {bhkTypes.slice(0, 6).map((bhk) => (
              <ServiceCard key={bhk.id} service={bhk} wide alt={`${bhk.name} by MM Interiors Hyderabad`} />
            ))}
          </div>
        </div>
      </section>

      {/* Cost guidance */}
      <section className="section section--alt">
        <div className="container home-cost">
          <div className="home-cost__body">
            <h2>Interior Design Cost in Hyderabad</h2>
            <div className="home-cost__text">
              <p>
                Interior design cost depends on your home size, scope of work, material choices,
                hardware quality and design complexity. Understanding these factors helps you
                plan your project budget effectively.
              </p>
              <p>
                We provide transparent scope and cost breakdowns during consultation, so you know
                exactly what to expect before your project begins.
              </p>
            </div>
            <div className="button-row">
              <Link to="/interior-design-cost-hyderabad" className="btn btn--primary">Cost Guide</Link>
              <Link to="/2bhk-interior-design-cost-hyderabad" className="btn btn--secondary">2BHK Cost</Link>
              <Link to="/3bhk-interior-design-cost-hyderabad" className="btn btn--secondary">3BHK Cost</Link>
            </div>
          </div>
          <img
            className="home-cost__image"
            src="/images/wardrobe/wardrobe-4.jpg"
            alt="Blue and white wardrobe with vanity, interior design project by MM Interiors Hyderabad"
            loading="lazy"
          />
        </div>
      </section>

      {/* Service area */}
      <section className="section">
        <div className="container"><div className="home-area">
          <h2>Interior Designers Serving Across Hyderabad</h2>
          <p>
            MM Interiors provides home interior design services across Hyderabad. Whether your home
            is in Gachibowli, Kondapur, Miyapur, Kukatpally, Manikonda, Banjara Hills, Jubilee Hills,
            Madhapur or any other area, we are ready to discuss your project.
          </p>
        </div></div>
      </section>

      {/* FAQ */}
      <FAQSection
        faqs={faqs}
        title="Frequently Asked Questions"
        description="Common questions about home interior design in Hyderabad."
      />

      {/* Consultation */}
      <CTASection
        title="Ready to Design Your Home?"
        description="Start with a free consultation. Tell us about your home, requirements and budget, and we will guide you through the next steps."
        ctaText="Get Free Home Consultation"
        ctaLink="/get-free-quote"
      />
    </>
  );
}
