import { useState, useMemo } from 'react';
import SEOHead from '../../components/SEO/SEOHead';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../components/PageIntro/PageIntro';
import { SearchIcon } from '../../components/Icons/Icons';
import CTASection from '../../components/CTA/CTASection';
import { getAllFaqs } from '../../data/faqs';
import './FAQPage.css';

const CATEGORY_TABS = [
  { key: 'all', label: 'All Questions' },
  { key: 'cost', label: 'Cost & Pricing' },
  { key: 'materials', label: 'Materials & Ply' },
  { key: 'process', label: 'Timeline & Process' },
  { key: 'kitchen', label: 'Kitchen & Wardrobes' },
];

export default function FAQPage() {
  const allFaqs = useMemo(() => getAllFaqs(), []);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [openIndices, setOpenIndices] = useState([0]); // First FAQ open by default

  const filteredFaqs = useMemo(() => {
    return allFaqs.filter(faq => {
      const matchesCat = activeCategory === 'all' || faq.category === activeCategory;
      if (!searchQuery.trim()) return matchesCat;
      const q = searchQuery.toLowerCase();
      const matchesSearch = 
        faq.question.toLowerCase().includes(q) || 
        faq.answer.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [allFaqs, activeCategory, searchQuery]);

  const toggleFAQ = (index) => {
    setOpenIndices(prev => 
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  return (
    <>
      <SEOHead />
      <div className="container">
        <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'FAQs' }]} />
      </div>

      <PageIntro title="Frequently Asked Questions">
        <p>
          Everything you need to know about pricing, materials, execution timelines and warranties
          in Hyderabad.
        </p>
      </PageIntro>

      <section className="section section--flush-top">
        <div className="container faq-page">
          <div className="faq-search">
            <SearchIcon size={20} />
            <input
              type="search"
              className="form-input"
              placeholder="Search by keyword, e.g. plywood, cost, modular kitchen"
              aria-label="Search questions"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="filters" role="group" aria-label="Filter questions">
            {CATEGORY_TABS.map(tab => (
              <button
                key={tab.key}
                type="button"
                className={`filters__btn ${activeCategory === tab.key ? 'is-active' : ''}`}
                aria-pressed={activeCategory === tab.key}
                onClick={() => setActiveCategory(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <p className="faq-count" aria-live="polite">
            Showing {filteredFaqs.length} {filteredFaqs.length === 1 ? 'question' : 'questions'}
            {searchQuery && ` for "${searchQuery}"`}
          </p>

          {filteredFaqs.length > 0 ? (
            <div className="faq-list">
              {filteredFaqs.map((faq, index) => {
                const isOpen = openIndices.includes(index) || searchQuery.trim().length > 0;
                return (
                  <div key={faq.question} className={`faq-item ${isOpen ? 'open' : ''}`}>
                    <button className="faq-question" onClick={() => toggleFAQ(index)} aria-expanded={isOpen}>
                      <span>{faq.question}</span>
                      <span className="faq-icon" aria-hidden="true" />
                    </button>
                    <div className="faq-answer"><p>{faq.answer}</p></div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="faq-empty">
              <h3>No matching questions found</h3>
              <p>Try searching for a different keyword or contact our design team directly.</p>
              <button type="button" className="btn btn--secondary" onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}>
                Reset Search
              </button>
            </div>
          )}
        </div>
      </section>

      <CTASection
        title="Have a Specific Question?"
        description="Our principal designer is available to answer all your home layout and budget questions."
        ctaText="Ask via WhatsApp"
        ctaLink="/contact"
      />
    </>
  );
}
