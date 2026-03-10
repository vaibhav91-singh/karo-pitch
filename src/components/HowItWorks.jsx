import React from 'react';

const HowItWorks = () => {
  const steps = [
    { title: "Apply", desc: "Share your pitch details and startup journey with our team." },
    { title: "Shortlisting", desc: "Selection based on sector, traction, and founder execution ability." },
    { title: "Pitch Room", desc: "Selected startups present directly to investors in a closed-room format." },
    { title: "Follow-ups", desc: "Direct matchmaking and investor follow-ups for interested startups." }
  ];

  return (
    <section className="section how-it-works" id="how-it-works">
      <div className="container">
        <h2 className="section-title text-center">How it <span className="text-gradient">works.</span></h2>
        <div className="steps-grid">
          {steps.map((step, index) => (
            <div className="step-card reveal" key={index} style={{ animationDelay: `${0.2 * index}s` }}>
              <div className="step-number">{index + 1}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        .text-center { text-align: center; margin-bottom: 4rem; }
        .steps-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
        }
        .step-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 2.5rem;
          position: relative;
          transition: all 0.3s ease;
        }
        .step-card:hover {
          border-color: var(--primary);
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
        }
        .step-number {
          font-family: var(--font-heading);
          font-size: 3rem;
          font-weight: 800;
          color: var(--primary);
          opacity: 0.2;
          position: absolute;
          top: 1.5rem;
          right: 2rem;
        }
        .step-title {
          font-size: 1.5rem;
          margin-bottom: 1rem;
          color: var(--text);
        }
        .step-desc {
          font-size: 0.95rem;
          line-height: 1.6;
        }
        @media (max-width: 1024px) {
          .steps-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 640px) {
          .steps-grid {
            grid-template-columns: 1fr;
          }
        }
      `}} />
    </section>
  );
};

export default HowItWorks;
