import { useId, useState } from 'react';

/**
 * FAQSection: accordion with the heading held in the left column.
 */
export default function FAQSection({ faqs, title, description }) {
  const [openIndex, setOpenIndex] = useState(null);
  const id = useId();

  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="section">
      <div className="container faq-layout">
        <div className="faq-layout__head">
          {title && <h2>{title}</h2>}
          {description && <p>{description}</p>}
        </div>
        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question} className={`faq-item ${isOpen ? 'open' : ''}`}>
                <button
                  id={`${id}-q-${index}`}
                  className="faq-question"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={`${id}-a-${index}`}
                >
                  <span>{faq.question}</span>
                  <span className="faq-icon" aria-hidden="true" />
                </button>
                <div id={`${id}-a-${index}`} className="faq-answer" role="region" aria-labelledby={`${id}-q-${index}`}>
                  <p>{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
