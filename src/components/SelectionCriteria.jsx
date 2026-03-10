import React from 'react';

const SelectionCriteria = () => {
  const signals = [
    { title: "Problem + Solution fit", desc: "Clear understanding of the pain point and a practical solution." },
    { title: "Real Traction", desc: "Evidence of revenue, users, pilots, or key milestones achieved." },
    { title: "Unit Economics", desc: "Strong path to profitability or practical business fundamentals." },
    { title: "Founder Clarity", desc: "Ability to execute and communicate the vision effectively." },
    { title: "Honest Storytelling", desc: "Learning from challenges and building momentum." }
  ];

  return (
    <section className="section selection" id="selection">
      <div className="container">
        <div className="selection-header reveal">
          <h2 className="section-title">What we <span className="text-gradient">look for.</span></h2>
          <p className="selection-subtitle">Selection signals for the Pitch Room.</p>
        </div>
        <div className="signals-list">
          {signals.map((s, i) => (
            <div className="signal-row reveal" key={i} style={{ animationDelay: `${0.1 * i}s` }}>
              <div className="signal-content">
                <h3 className="signal-title">{s.title}</h3>
                <p className="signal-desc">{s.desc}</p>
              </div>
              <div className="signal-icon">
                <div className="dot"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        .selection-header {
          text-align: center;
          margin-bottom: 5rem;
        }
        .signals-list {
          max-width: 800px;
          margin: 0 auto;
        }
        .signal-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 2.5rem 0;
          border-bottom: 1px solid var(--border);
          transition: all 0.3s ease;
        }
        .signal-row:hover {
          padding-left: 1rem;
        }
        .signal-row:last-child {
          border-bottom: none;
        }
        .signal-title {
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
          color: var(--text);
        }
        .signal-desc {
          font-size: 1rem;
          color: var(--text-dim);
        }
        .dot {
          width: 12px;
          height: 12px;
          background: var(--primary);
          border-radius: 50%;
          box-shadow: 0 0 20px var(--primary);
        }
        @media (max-width: 640px) {
          .signal-row {
            flex-direction: column;
            align-items: flex-start;
            gap: 1.5rem;
          }
          .signal-icon {
            display: none;
          }
        }
      `}} />
    </section>
  );
};

export default SelectionCriteria;
