import SEOHead from '../../components/SEO/SEOHead';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';

export default function TermsPage() {
  return (
    <>
      <SEOHead />
      <div className="container"><Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Terms and Conditions' }]} /></div>
      <section className="section">
        <div className="container"><div className="prose">
          <h1>Terms and Conditions</h1>
          {/* [REPLACE_WITH_VERIFIED_LEGAL_CONTENT] */}
          <p>These terms and conditions govern your use of the MM Interiors website and services. By using this website, you agree to these terms.</p>
          <p>For detailed terms related to interior design services, project agreements and payment terms, please contact us directly.</p>
        </div></div>
      </section>
    </>
  );
}
