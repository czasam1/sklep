import { memo } from 'react';
import './Hero.css';

const Hero = memo(() => {
  return (
    <div className="hero">
      <div className="hero-text">
        <div className="hero-tag">Ręcznie robione z miłością</div>
        <h1 className="hero-title">
          Torby robione<br />ręcznie,<br /><em>na zawsze.</em>
        </h1>
        <p className="hero-desc">
          Każda torebka i torba jest jedyna w swoim rodzaju, szyta powoli i starannie z wyselekcjonowanych materiałów. Bez maszyn, bez skrótów.
        </p>
        <a href="#shop" className="btn-primary">Przejrzyj kolekcję</a>
      </div>
      <div className="hero-visual">
        <div className="hero-illustration">
          <svg viewBox="0 0 260 260" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="60" y="100" width="140" height="110" rx="6" className="svg-fill-primary" opacity="0.35"/>
            <rect x="65" y="105" width="130" height="100" rx="5" className="svg-fill-secondary"/>
            <path d="M90 105 Q85 70 95 55" className="svg-stroke-accent" strokeWidth="8" strokeLinecap="round" fill="none"/>
            <path d="M170 105 Q175 70 165 55" className="svg-stroke-accent" strokeWidth="8" strokeLinecap="round" fill="none"/>
            <rect x="90" y="53" width="80" height="8" rx="4" className="svg-fill-accent"/>
            <line x1="65" y1="135" x2="195" y2="135" className="svg-stroke-primary" strokeWidth="1"/>
            <rect x="95" y="145" width="70" height="45" rx="4" fill="none" className="svg-stroke-accent" strokeWidth="1.5"/>
            <circle cx="130" cy="144" r="4" className="svg-fill-accent"/>
            <circle cx="75" cy="115" r="2" className="svg-fill-accent" opacity="0.5"/>
            <circle cx="83" cy="115" r="2" className="svg-fill-accent" opacity="0.5"/>
            <circle cx="91" cy="115" r="2" className="svg-fill-accent" opacity="0.5"/>
            <circle cx="155" cy="122" r="5" className="svg-fill-primary"/>
            <circle cx="155" cy="115" r="3.5" className="svg-fill-secondary" opacity="0.8"/>
            <circle cx="162" cy="118" r="3.5" className="svg-fill-secondary" opacity="0.8"/>
            <circle cx="162" cy="126" r="3.5" className="svg-fill-secondary" opacity="0.8"/>
            <circle cx="155" cy="129" r="3.5" className="svg-fill-secondary" opacity="0.8"/>
            <circle cx="148" cy="126" r="3.5" className="svg-fill-secondary" opacity="0.8"/>
            <circle cx="148" cy="118" r="3.5" className="svg-fill-secondary" opacity="0.8"/>
            <circle cx="155" cy="122" r="3" className="svg-fill-accent" opacity="0.6"/>
          </svg>
        </div>
      </div>
    </div>
  );
});

Hero.displayName = 'Hero';

export default Hero;