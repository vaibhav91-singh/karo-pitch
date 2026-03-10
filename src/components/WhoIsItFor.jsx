import React from 'react';

const WhoIsItFor = () => {
  const categories = ["D2C Brands", "MSMEs", "Consumer Startups", "Manufacturing", "Tech Startups"];

  return (
    <section className="section who-for" id="who-is-it-for">
      <div className="container">
        <div className="who-container glass reveal">
          <div className="who-header">
            <h2 className="section-title">Who is it <span className="text-gradient">for?</span></h2>
            <p className="who-subtitle">Early-stage founders from across India, especially Tier-2, Tier-3 cities and Bharat, building real businesses.</p>
          </div>
          <div className="categories-cloud">
            {categories.map((cat, i) => (
              <div className="category-tag reveal" key={i} style={{ animationDelay: `${0.1 * i}s` }}>
                {cat}
              </div>
            ))}
          </div>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        .who-container {
          padding: 5rem;
          border-radius: 40px;
          text-align: center;
        }
        .who-header {
          max-width: 600px;
          margin: 0 auto 3.5rem;
        }
        .who-subtitle {
          font-size: 1.1rem;
          margin-top: 1rem;
        }
        .categories-cloud {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 1.5rem;
        }
        .category-tag {
          padding: 1rem 2rem;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 100px;
          font-weight: 600;
          font-size: 1.1rem;
          color: var(--text);
          transition: all 0.3s ease;
        }
        .category-tag:hover {
          background: var(--primary);
          color: #000;
          transform: scale(1.05);
          border-color: var(--primary);
        }
        @media (max-width: 768px) {
          .who-container {
            padding: 3rem 1.5rem;
          }
          .category-tag {
            font-size: 0.9rem;
            padding: 0.7rem 1.2rem;
          }
        }
      `}} />
    </section>
  );
};

export default WhoIsItFor;
