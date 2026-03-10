import React from 'react';

const TrustedBy = () => {
  return (
    <section className="section trusted" id="about">
      <div className="container">
        <div className="trusted-grid">
          <div className="trusted-content reveal">
            <h2 className="section-title">Trusted by a storytelling platform <br /><span className="text-gradient">founders already know.</span></h2>
            <p>Over the past 5 years, KaroStartup has built one of India’s largest startup storytelling platforms, sharing thousands of founder journeys and inspiring entrepreneurs across the country.</p>
            <div className="stats">
              <div className="stat-item">
                <h3 className="stat-number text-gradient">5+</h3>
                <p className="stat-label">Years of Stories</p>
              </div>
              <div className="stat-item">
                <h3 className="stat-number text-gradient">1000s</h3>
                <p className="stat-label">Founder Journeys</p>
              </div>
            </div>
          </div>
          <div className="trusted-image reveal reveal-2">
            <div className="glass-card">
              <p className="card-quote">"Karo Pitch is the next step: turning stories into structured investor access."</p>
              <div className="card-author">
                <div className="author-info">
                  <span className="author-name">KaroStartup Ecosystem</span>
                  <span className="author-role">Building for Bharat</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        .trusted-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 4rem;
          align-items: center;
        }
        .section-title {
          font-size: 3rem;
          margin-bottom: 2rem;
        }
        .stats {
          display: flex;
          gap: 3rem;
          margin-top: 3rem;
        }
        .stat-number {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
        }
        .glass-card {
          background: var(--glass);
          border: 1px solid var(--border);
          border-radius: 24px;
          padding: 3rem;
          position: relative;
          overflow: hidden;
        }
        .glass-card::before {
          content: '"';
          position: absolute;
          top: -20px;
          left: 20px;
          font-size: 10rem;
          color: var(--primary);
          opacity: 0.1;
          font-family: serif;
        }
        .card-quote {
          font-size: 1.5rem;
          font-weight: 500;
          color: var(--text);
          margin-bottom: 2rem;
          line-height: 1.4;
        }
        .author-name {
          display: block;
          font-weight: 600;
          color: var(--text);
        }
        .author-role {
          font-size: 0.9rem;
          color: var(--text-dim);
        }
        @media (max-width: 968px) {
          .trusted-grid {
            grid-template-columns: 1fr;
          }
        }
      `}} />
    </section>
  );
};

export default TrustedBy;
