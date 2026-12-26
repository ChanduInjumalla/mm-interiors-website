import SEOHead from '../../components/SEO/SEOHead';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import SectionHead from '../../components/SectionHead/SectionHead';
import PageIntro from '../../components/PageIntro/PageIntro';
import CTASection from '../../components/CTA/CTASection';
import ServiceCard from '../../components/ServiceCard/ServiceCard';
import { services } from '../../data/services';

/**
 * ServicesPage — Service hub
 * URL: /services
 * H1: Interior Design Services in Hyderabad
 */
export default function ServicesPage() {
  const roomServices = services.filter(s => s.category === 'rooms');
  const finishServices = services.filter(s => s.category === 'finishes');
  const executionServices = services.filter(s => s.category === 'execution');

  return (
    <>
      <SEOHead />

      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Services' },
        ]} />
      </div>

      <PageIntro>
        <p>
          Explore interiors by room, finish or trade. Every service can be taken on its own or as
          part of a complete home project.
        </p>
      </PageIntro>

      {/* Room Services */}
      <section className="section section--flush-top" id="room-services">
        <div className="container">
          <SectionHead title="Room Interior Design" description="Each room designed for its specific purpose, storage needs and family use." />
          <div className="grid grid--3">
            {roomServices.map(s => <ServiceCard key={s.id} service={s} />)}
          </div>
        </div>
      </section>

      {/* Finishes */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Ceilings, Walls & Lighting" description="The details that complete the design: ceilings, panels, wallpaper, lighting and paint." />
          <div className="grid grid--3">
            {finishServices.map(s => <ServiceCard key={s.id} service={s} />)}
          </div>
        </div>
      </section>

      {/* Execution */}
      <section className="section">
        <div className="container">
          <SectionHead title="Furniture, Electrical & More" description="Supporting services that complete your home project: furniture, electrical, plumbing, flooring and renovation." />
          <div className="grid grid--3">
            {executionServices.map(s => <ServiceCard key={s.id} service={s} />)}
          </div>
        </div>
      </section>

      <CTASection
        title="Not Sure Where to Start?"
        description="Tell us about your home and we will recommend the right services for your project."
        ctaText="Get Free Consultation"
      />
    </>
  );
}
