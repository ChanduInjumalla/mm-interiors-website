import { useParams, Link } from 'react-router-dom';
import SEOHead from '../../components/SEO/SEOHead';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import CTASection from '../../components/CTA/CTASection';
import { getProjectBySlug } from '../../data/projects';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <div className="status-page">
        <div className="container">
          <h1>Project Not Found</h1>
          <p>This project does not exist or has been moved.</p>
          <div className="button-row">
            <Link to="/interior-design-projects" className="btn btn--primary">View All Projects</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEOHead overrides={{ title: project.title + ' | MM Interiors', description: project.description }} />
      <div className="container">
        <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Projects', path: '/interior-design-projects' }, { label: project.title }]} />
      </div>
      <section className="section">
        <div className="container"><div className="prose">
          <h1>{project.title}</h1>
          <p>{project.description}</p>
        </div></div>
      </section>
      <CTASection title="Start Your Own Project" ctaText="Get Free Consultation" />
    </>
  );
}
