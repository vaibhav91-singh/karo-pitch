import React from 'react';

const PitchRoom = () => {
  return (
    <section className="section pitch-room" id="pitch-room">
      <div className="container">
        <div className="pitch-card glass reveal">
          <div className="pitch-badge">Live Format</div>
          <h2 className="section-title">The Pitch Room <span className="text-gradient">Format.</span></h2>
          <div className="format-grid">
            <div className="format-item">
              <span className="time">5-7 min</span>
              <span className="label">Pitch Presentation</span>
            </div>
            <div className="format-divider"></div>
            <div className="format-item">
              <span className="time">5 min</span>
              <span className="label">Investor Q&A</span>
            </div>
            <div className="format-divider"></div>
            <div className="format-item">
              <span className="time">Match</span>
              <span className="label">Post-session matchmaking</span>
            </div>
          </div>
          <div className="pitch-footer">
            <p className="pitch-note">
              <span className="lock-icon">🔒</span>
              This is designed to feel like a closed-room investor pitch while keeping the platform accessible for founders across India.
            </p>
          </div>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        .pitch-card {
          padding: 5rem;
          border-radius: 40px;
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        .pitch-badge {
          display: inline-block;
          padding: 0.4rem 1rem;
          background: rgba(0, 234, 140, 0.1);
          color: var(--primary);
          border-radius: 100px;
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          margin-bottom: 2rem;
        }
        .format-grid {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 3rem;
          margin-top: 4rem;
        }
        .format-item {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .time {
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--text);
          font-family: var(--font-heading);
        }
        .label {
          font-size: 1rem;
          color: var(--text-dim);
        }
        .format-divider {
          width: 1px;
          height: 60px;
          background: var(--border);
        }
        .pitch-footer {
          margin-top: 5rem;
          padding-top: 3rem;
          border-top: 1px solid var(--border);
        }
        .pitch-note {
          font-size: 0.95rem;
          color: var(--text-dim);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.8rem;
        }
        .lock-icon {
          font-size: 1.2rem;
        }
        @media (max-width: 768px) {
          .pitch-card {
            padding: 3rem 1.5rem;
          }
          .format-grid {
            flex-direction: column;
            gap: 2rem;
          }
          .format-divider {
            width: 50%;
            height: 1px;
          }
        }
      `}} />
    </section>
  );
};

export default PitchRoom;
