import React, { useState } from 'react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: "Is Karo Pitch only for tech startups?",
      a: "No. We welcome real businesses across D2C, MSME, consumer, manufacturing, and tech."
    },
    {
      q: "Do I need to be fundraising right now?",
      a: "It helps, but not required. If the business is strong and the story is clear, you can still apply."
    },
    {
      q: "Is this open to founders outside metro cities?",
      a: "Yes. The platform is built specifically to increase access for founders from Tier-2, Tier-3 cities, and Bharat."
    }
  ];

  return (
    <section className="section faq" id="faqs">
      <div className="container">
        <h2 className="section-title text-center">Frequently Asked <span className="text-gradient">Questions.</span></h2>
        <div className="faq-list">
          {faqs.map((faq, i) => (
            <div className={`faq-item reveal ${openIndex === i ? 'open' : ''}`} key={i} onClick={() => setOpenIndex(openIndex === i ? null : i)}>
              <div className="faq-question">
                <h3>{faq.q}</h3>
                <span className="arrow">↓</span>
              </div>
              <div className="faq-answer">
                <p>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        .faq-list {
          max-width: 800px;
          margin: 0 auto;
        }
        .faq-item {
          border: 1px solid var(--border);
          border-radius: 16px;
          margin-bottom: 1rem;
          cursor: pointer;
          overflow: hidden;
          transition: all 0.3s ease;
        }
        .faq-item:hover {
          border-color: var(--primary);
        }
        .faq-question {
          padding: 1.5rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .faq-question h3 {
          font-size: 1.1rem;
          font-weight: 600;
        }
        .arrow {
          transition: transform 0.3s ease;
          color: var(--primary);
        }
        .faq-item.open .arrow {
          transform: rotate(180deg);
        }
        .faq-answer {
          max-height: 0;
          overflow: hidden;
          transition: all 0.3s ease;
          background: var(--surface);
        }
        .faq-item.open .faq-answer {
          max-height: 200px;
          padding: 0 2rem 2rem;
        }
      `}} />
    </section>
  );
};

export default FAQ;
