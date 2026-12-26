import { Link } from 'react-router-dom';
import SEOHead from '../../components/SEO/SEOHead';

export default function ThankYouPage() {
  return (
    <>
      <SEOHead />
      <div className="status-page">
        <div className="container">
          <h1>Thank You for Reaching Out!</h1>
          <p>
            We have received your inquiry and will get back to you shortly. In the meantime, feel
            free to explore our work.
          </p>
          <div className="button-row">
            <Link to="/" className="btn btn--primary">Back to Home</Link>
            <Link to="/interior-design-projects" className="btn btn--secondary">View Projects</Link>
          </div>
        </div>
      </div>
    </>
  );
}
