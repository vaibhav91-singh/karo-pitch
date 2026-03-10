import React from 'react';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-gradient"></div>
      <div className="container hero-content">
        <div className="hero-badge reveal">
          <span className="badge-text">Pitch to investors. From Bharat.</span>
        </div>
        <h1 className="hero-title reveal reveal-1">
          Turn your startup story into <br />
          <span className="text-gradient">Structured Investor Access.</span>
        </h1>
        <p className="hero-subtitle reveal reveal-2">
          Karo Pitch is where selected early-stage founders present directly to investors 
          in a closed-room style pitch showcase. Tailored for Bharat's most promising startups.
        </p>
        <div className="hero-actions reveal reveal-3">
          <button className="btn btn-primary">Apply to Pitch</button>
          <button className="btn btn-secondary">View Investor Deck</button>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        .hero {
          position: relative;
          padding: 12rem 0 8rem;
          min-height: 100vh;
          display: flex;
          align-items: center;
          overflow: hidden;
        }
        .hero-gradient {
          position: absolute;
          top: -20%;
          left: 50%;
          transform: translateX(-50%);
          width: 80%;
          height: 80%;
          background: radial-gradient(circle, rgba(0, 234, 140, 0.1) 0%, rgba(0, 112, 243, 0.05) 50%, transparent 100%);
          filter: blur(80px);
          z-index: -1;
        }
        .hero-content {
          text-align: center;
        }
        .hero-badge {
          display: inline-block;
          padding: 0.5rem 1rem;
          background: var(--glass);
          border: 1px solid var(--border);
          border-radius: 100px;
          margin-bottom: 2rem;
        }
        .badge-text {
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--primary);
        }
        .hero-title {
          font-size: 4.5rem;
          margin-bottom: 1.5rem;
          letter-spacing: -0.02em;
        }
        .hero-subtitle {
          font-size: 1.25rem;
          max-width: 700px;
          margin: 0 auto 2.5rem;
          color: var(--text-dim);
        }
        .hero-actions {
          display: flex;
          justify-content: center;
          gap: 1rem;
        }
        @media (max-width: 768px) {
          .hero-title {
            font-size: 3rem;
          }
          .hero-actions {
            flex-direction: column;
            width: 100%;
            max-width: 300px;
            margin: 0 auto;
          }
          .btn {
            width: 100%;
            justify-content: center;
          }
        }
      `}} />
    </section>
  );
};

export default Hero;
