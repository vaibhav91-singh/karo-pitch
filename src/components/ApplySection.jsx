import React from 'react';

const ApplySection = () => {
  const checklist = [
    "Startup name + website",
    "Category + what you do (1–2 lines)",
    "Traction (revenue, users, pilots, milestones)",
    "Ask (funding amount, type, and use)",
    "Team overview"
  ];

  return (
    <section className="section apply" id="apply">
      <div className="container">
        <div className="apply-container glass reveal">
          <div className="apply-content">
            <h2 className="section-title">Ready to <span className="text-gradient">Pitch?</span></h2>
            <p className="apply-subtitle">Share your startup details and we’ll get back after review.</p>
            
            <div className="checklist-box">
              <h4 className="checklist-title">Application Checklist:</h4>
              <ul className="checklist">
                {checklist.map((item, i) => (
                  <li key={i} className="checklist-item">
                    <div className="check-box"></div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button className="btn btn-primary btn-large">Apply to Karo Pitch</button>
          </div>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        .apply-container {
          padding: 6rem;
          border-radius: 48px;
          position: relative;
          background: linear-gradient(180deg, rgba(20, 20, 22, 0) 0%, rgba(0, 234, 140, 0.05) 100%);
        }
        .apply-content {
          max-width: 600px;
          margin: 0 auto;
          text-align: center;
        }
        .apply-subtitle {
          font-size: 1.2rem;
          margin-top: 1rem;
          margin-bottom: 3rem;
        }
        .checklist-box {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 24px;
          padding: 2.5rem;
          text-align: left;
          margin-bottom: 3rem;
        }
        .checklist-title {
          font-size: 1.1rem;
          margin-bottom: 1.5rem;
          color: var(--text);
        }
        .checklist {
          list-style: none;
        }
        .checklist-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
          font-size: 1rem;
          color: var(--text-dim);
        }
        .check-box {
          width: 20px;
          height: 20px;
          border: 2px solid var(--primary);
          border-radius: 6px;
        }
        .btn-large {
          padding: 1.2rem 3rem;
          font-size: 1.1rem;
          width: 100%;
        }
        @media (max-width: 768px) {
          .apply-container {
            padding: 3rem 1.5rem;
          }
        }
      `}} />
    </section>
  );
};

export default ApplySection;
