import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-content">
        <div className="logo">
          <span className="logo-text">Karo<span className="text-gradient">Pitch</span></span>
        </div>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#how-it-works">Process</a>
          <a href="#faqs">FAQs</a>
          <button className="btn btn-primary nav-cta">Apply to Pitch</button>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          padding: 1.5rem 0;
          transition: all 0.3s ease;
        }
        .navbar.scrolled {
          background: rgba(10, 10, 12, 0.8);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          padding: 1rem 0;
          border-bottom: 1px solid var(--border);
        }
        .nav-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo-text {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-weight: 700;
        }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 2.5rem;
        }
        .nav-links a {
          font-size: 0.9rem;
          font-weight: 500;
          opacity: 0.8;
        }
        .nav-links a:hover {
          opacity: 1;
          color: var(--primary);
        }
        @media (max-width: 768px) {
          .nav-links {
            display: none;
          }
        }
      `}} />
    </nav>
  );
};

export default Navbar;
