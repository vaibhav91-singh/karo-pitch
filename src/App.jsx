import React, { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustedBy from './components/TrustedBy'
import HowItWorks from './components/HowItWorks'
import WhoIsItFor from './components/WhoIsItFor'
import Benefits from './components/Benefits'
import SelectionCriteria from './components/SelectionCriteria'
import PitchRoom from './components/PitchRoom'
import ApplySection from './components/ApplySection'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

function App() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }, []);

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <HowItWorks />
        <WhoIsItFor />
        <Benefits />
        <SelectionCriteria />
        <PitchRoom />
        <ApplySection />
        <FAQ />
      </main>
      <Footer />
      <style dangerouslySetInnerHTML={{ __html: `
        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .reveal.active {
          opacity: 1;
          transform: translateY(0);
        }
        main {
          overflow: hidden;
        }
      `}} />
    </div>
  )
}

export default App
