import { useEffect, useState, useMemo } from 'react';
import SEOHead from '../../components/SEO/SEOHead';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../components/PageIntro/PageIntro';
import { CloseIcon } from '../../components/Icons/Icons';
import CTASection from '../../components/CTA/CTASection';
import { getAllPhotos } from '../../data/businessInfo';
import './GalleryPage.css';

const CATEGORIES = [
  { key: 'all', label: 'All' },
  { key: 'kitchen', label: 'Kitchen' },
  { key: 'wardrobe', label: 'Wardrobes' },
  { key: 'pooja-room', label: 'Pooja Room' },
  { key: 'tv-unit', label: 'TV Unit' },
  { key: 'living-room', label: 'Living Room' },
  { key: 'bedroom', label: 'Bedroom' },
  { key: 'bathroom', label: 'Bathroom' },
  { key: 'kids-room', label: 'Kids Room' },
  { key: 'false-ceiling', label: 'False Ceiling' },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  useEffect(() => {
    if (!lightboxPhoto) return;
    const onKeyDown = (e) => e.key === 'Escape' && setLightboxPhoto(null);
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxPhoto]);

  const allPhotos = useMemo(() => getAllPhotos(), []);
  
  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'all') return allPhotos;
    return allPhotos.filter(p => p.category === activeCategory);
  }, [activeCategory, allPhotos]);

  return (
    <>
      <SEOHead />
      <div className="container"><Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Gallery' }]} /></div>

      <PageIntro title="Our Work in Pictures">
        <p>Browse genuine photographs from our completed interior projects across Hyderabad.</p>
      </PageIntro>

      <section className="section section--flush-top">
        <div className="container">
          <div className="filters" role="group" aria-label="Filter photos">
            {CATEGORIES.map(cat => (
              <button
                key={cat.key}
                type="button"
                className={`filters__btn ${activeCategory === cat.key ? 'is-active' : ''}`}
                aria-pressed={activeCategory === cat.key}
                onClick={() => setActiveCategory(cat.key)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {filteredPhotos.map((photo) => (
              <button
                key={photo.src}
                type="button"
                className="gallery-item"
                onClick={() => setLightboxPhoto(photo)}
              >
                <img src={photo.src} alt={photo.alt} loading="lazy" />
              </button>
            ))}
          </div>

          {filteredPhotos.length === 0 && (
            <p className="gallery-empty">No photos in this category yet. Check back soon.</p>
          )}
        </div>
      </section>

      {lightboxPhoto && (
        <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label={lightboxPhoto.alt} onClick={() => setLightboxPhoto(null)}>
          <button type="button" className="gallery-lightbox__close" onClick={() => setLightboxPhoto(null)} aria-label="Close" autoFocus>
            <CloseIcon size={26} />
          </button>
          <figure onClick={e => e.stopPropagation()}>
            <img src={lightboxPhoto.src} alt={lightboxPhoto.alt} />
            <figcaption>{lightboxPhoto.alt}</figcaption>
          </figure>
        </div>
      )}

      <CTASection title="Like What You See?" description="Contact us to discuss your own home interior project." ctaText="Get Free Consultation" />
    </>
  );
}
