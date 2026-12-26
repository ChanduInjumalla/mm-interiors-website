import SectionHead from '../SectionHead/SectionHead';
import ServiceCard from '../ServiceCard/ServiceCard';

/**
 * RelatedPages: contextual internal links (3 to 6 per page).
 */
export default function RelatedPages({ title = 'Explore Related Services', pages }) {
  if (!pages || pages.length === 0) return null;
  const items = pages.slice(0, 6);

  return (
    <section className="section">
      <div className="container">
        <SectionHead title={title} />
        <div className={`grid ${items.length % 4 === 0 ? 'grid--4' : 'grid--3'}`}>
          {items.map((page) => (
            <ServiceCard key={page.url} service={page} alt={page.name} />
          ))}
        </div>
      </div>
    </section>
  );
}
