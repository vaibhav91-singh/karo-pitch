import React from 'react';

const Footer = () => {
  return (
    <footer className="footer section">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h2 className="logo-text">Karo<span className="text-gradient">Pitch</span></h2>
            <p className="footer-tagline">by KaroStartup</p>
            <p className="footer-desc">Building India’s most accessible startup discovery and funding platform for Bharat entrepreneurs.</p>
          </div>
          <div className="footer-links-group">
            <div className="footer-links">
              <h4>Platform</h4>
              <a href="#about">About</a>
              <a href="#how-it-works">Process</a>
              <a href="#benefits">Benefits</a>
              <a href="#apply">Apply</a>
            </div>
            <div className="footer-links">
              <h4>Connect</h4>
              <a href="https://www.karostartup.com/" target="_blank" rel="noreferrer">Website</a>
              <a href="mailto:contact@karostartup.co" target="_blank" rel="noreferrer">Email Us</a>
              <a href="#" target="_blank" rel="noreferrer">LinkedIn</a>
              <a href="#" target="_blank" rel="noreferrer">Twitter</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Karo Pitch. All rights reserved.</p>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        .footer {
          background: var(--surface);
          border-top: 1px solid var(--border);
          padding-bottom: 3rem;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 4rem;
          margin-bottom: 5rem;
        }
        .footer-desc {
          margin-top: 1.5rem;
          max-width: 400px;
        }
        .footer-links-group {
          display: flex;
          justify-content: space-between;
          gap: 2rem;
        }
        .footer-links h4 {
          margin-bottom: 1.5rem;
          color: var(--text);
          font-size: 1rem;
        }
        .footer-links a {
          display: block;
          margin-bottom: 0.8rem;
          color: var(--text-dim);
          font-size: 0.9rem;
        }
        .footer-links a:hover {
          color: var(--primary);
        }
        .footer-bottom {
          padding-top: 2rem;
          border-top: 1px solid var(--border);
          text-align: center;
          font-size: 0.9rem;
          color: var(--text-dim);
        }
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .footer-links-group {
            flex-direction: column;
            gap: 2rem;
          }
        }
      `}} />
    </footer>
  );
};

export default Footer;
