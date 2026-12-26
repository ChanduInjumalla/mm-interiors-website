import SEOHead from '../../components/SEO/SEOHead';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../components/PageIntro/PageIntro';
import CTASection from '../../components/CTA/CTASection';

export default function BlogPage() {
  return (
    <>
      <SEOHead />
      <div className="container"><Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Blog' }]} /></div>

      <PageIntro title="Our Blog is Being Prepared">
        <p>
          We are preparing helpful articles on interior design cost, materials, process and design
          ideas for Hyderabad homeowners.
        </p>
      </PageIntro>

      <CTASection title="Have a Design Question?" description="Contact us directly with your question. We are happy to help." ctaText="Contact Us" ctaLink="/contact" />
    </>
  );
}
