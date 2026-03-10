import React from 'react';

const Benefits = () => {
  const founderBenefits = [
    "Direct investor access without endless cold outreach",
    "Structured pitch format to tell your story clearly",
    "Mentorship & feedback from top investors",
    "Visibility through KaroStartup’s ecosystem"
  ];

  const investorBenefits = [
    "Curated deal flow beyond metro bubbles",
    "Bharat-first opportunities in under-discovered markets",
    "Comparable pitches in a structured format",
    "Founder context backed by a storytelling ecosystem"
  ];

  return (
    <section className="section benefits" id="benefits">
      <div className="container">
        <div className="benefits-grid">
          <div className="benefit-col founder reveal">
            <h3 className="benefit-header"><span className="text-gradient">For Founders</span></h3>
            <ul className="benefit-list">
              {founderBenefits.map((b, i) => (
                <li key={i} className="benefit-item">
                  <span className="check">✓</span> {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="benefit-col investor reveal reveal-1">
            <h3 className="benefit-header"><span className="text-gradient">For Investors</span></h3>
            <ul className="benefit-list">
              {investorBenefits.map((b, i) => (
                <li key={i} className="benefit-item">
                  <span className="check">✓</span> {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        .benefits-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
        }
        .benefit-col {
          background: var(--surface);
          padding: 4rem;
          border-radius: 32px;
          border: 1px solid var(--border);
          transition: border-color 0.3s ease;
        }
        .benefit-col:hover {
          border-color: var(--primary);
        }
        .benefit-header {
          font-size: 2.2rem;
          margin-bottom: 2.5rem;
        }
        .benefit-list {
          list-style: none;
        }
        .benefit-item {
          font-size: 1.1rem;
          margin-bottom: 1.5rem;
          display: flex;
          gap: 1rem;
          color: var(--text-dim);
          line-height: 1.4;
        }
        .check {
          color: var(--primary);
          font-weight: 700;
        }
        @media (max-width: 968px) {
          .benefits-grid {
            grid-template-columns: 1fr;
          }
          .benefit-col {
            padding: 2.5rem;
          }
        }
      `}} />
    </section>
  );
};

export default Benefits;
