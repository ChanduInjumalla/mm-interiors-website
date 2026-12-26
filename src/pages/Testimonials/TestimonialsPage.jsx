import SEOHead from '../../components/SEO/SEOHead';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../components/PageIntro/PageIntro';
import CTASection from '../../components/CTA/CTASection';
import { getAllTestimonials } from '../../data/testimonials';
import './TestimonialsPage.css';

export default function TestimonialsPage() {
  const testimonials = getAllTestimonials();
  return (
    <>
      <SEOHead />
      <div className="container"><Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Reviews' }]} /></div>

      <PageIntro title="What Our Clients Say">
        {testimonials.length === 0 && (
          <p>
            We are updating our reviews section with verified customer feedback. Contact us for
            references from past clients.
          </p>
        )}
      </PageIntro>

      {testimonials.length > 0 && (
        <section className="section section--flush-top">
          <div className="container reviews">
            {testimonials.map((review) => (
              <figure key={review.id} className="review">
                <p className="review__rating">Rated {review.rating} out of 5</p>
                <blockquote>{review.text}</blockquote>
                <figcaption>
                  <strong>{review.name}</strong>
                  <span>{review.location} · {review.service}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <CTASection title="Start Your Home Interior Project" description="Join our growing list of happy homeowners in Hyderabad." ctaText="Get Free Consultation" />
    </>
  );
}
