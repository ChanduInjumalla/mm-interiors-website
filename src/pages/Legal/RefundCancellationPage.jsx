import SEOHead from '../../components/SEO/SEOHead';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';

export default function RefundCancellationPage() {
  return (
    <>
      <SEOHead />
      <div className="container"><Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Refund & Cancellation' }]} /></div>
      <section className="section">
        <div className="container"><div className="prose">
          <h1>Refund & Cancellation Policy</h1>
          {/* [REPLACE_WITH_VERIFIED_LEGAL_CONTENT] */}
          <p>This policy outlines our approach to refunds and cancellations for interior design services. Specific terms are discussed and agreed upon as part of your project agreement.</p>
          <p>For questions about refunds or cancellations, please contact us directly.</p>
        </div></div>
      </section>
    </>
  );
}
