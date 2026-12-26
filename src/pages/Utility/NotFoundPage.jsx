import { Link } from 'react-router-dom';
import SEOHead from '../../components/SEO/SEOHead';

export default function NotFoundPage() {
  return (
    <>
      <SEOHead />
      <div className="status-page">
        <div className="container">
          <h1>Page Not Found</h1>
          <p>
            The page you are looking for does not exist or has been moved. Here are some helpful
            links instead:
          </p>
          <div className="button-row">
            <Link to="/" className="btn btn--primary">Home</Link>
            <Link to="/services" className="btn btn--secondary">Services</Link>
            <Link to="/interior-design-projects" className="btn btn--secondary">Projects</Link>
            <Link to="/contact" className="btn btn--secondary">Contact</Link>
          </div>
        </div>
      </div>
    </>
  );
}
