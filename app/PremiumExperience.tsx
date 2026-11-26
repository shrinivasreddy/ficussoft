'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';

import { ScrollCounter, useScrollReveal } from './ScrollMotion';

const IMG = {
  circuit: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1500&q=85',
  people: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=85',
};

const services = [
  { number: '01', name: 'Product engineering', copy: 'From a proof of concept or an investor-ready prototype to a flagship product built for competitive advantage, FicusSoft helps teams turn early ideas into successful market solutions.', tags: ['Proof of concept', 'Rapid prototyping', 'Flagship products', 'Product development'], tone: 'violet' },
  { number: '02', name: 'AI/ML solutions', copy: 'FicusSoft partners with industry leaders on visual-inspection solutions—from preparing training data and developing algorithms to validating results against the client’s goals.', tags: ['Visual inspection', 'Training data', 'Algorithm development', 'Result validation'], tone: 'orange' },
  { number: '03', name: 'Embedded solutions', copy: 'FicusSoft connects sensor data with predictive intelligence to help protect valuable company assets, reduce service costs, and support better operational decisions.', tags: ['Sensor data', 'Predictability engine', 'Asset protection', 'SEMI industry'], tone: 'green' },
];

const labModes = [
  { name: 'Visual inspection', label: 'VISION MODEL / SIMULATION', metric: '99.2%', caption: 'simulated detection confidence', color: '#bb85ff', chips: ['ANOMALY DETECTED', 'SAMPLE FRAME', '18 ms (SIMULATED)'], description: 'Identify surface defects, missing components, and quality issues before they leave the line.' },
  { name: 'Product journey', label: 'PRODUCT BUILD / IN PROGRESS', metric: 'POC→', caption: 'prototype to flagship product', color: '#fb9f70', chips: ['CONCEPT SHAPED', 'PROTOTYPE READY', 'MARKET FOCUSED'], description: 'Move an early solution concept through proof of concept and prototype toward a successful product in the market.' },
  { name: 'Predictive systems', label: 'PREDICTIVE MAINTENANCE / EXAMPLE', metric: '50%', caption: 'reported semiconductor service-cost reduction', color: '#96ddb1', chips: ['SENSOR DATA', 'PREDICTION ACTIVE', 'ASSET PROTECTED'], description: 'FicusSoft reports a 50% reduction in service costs from using sensor data and its proprietary predictability engine in the semiconductor industry.' },
];

const clients = [
  { name: 'Visa', field: 'Payments & platforms', accent: '#d8eeff' },
  { name: 'HP', field: 'Technology & devices', accent: '#dfd4f1' },
  { name: 'Hitachi', field: 'Industrial technology', accent: '#cfe9d7' },
  { name: 'SAP', field: 'Enterprise software', accent: '#ffe1bd' },
  { name: 'Verizon', field: 'Connectivity', accent: '#ffd8d2' },
  { name: 'Marubeni', field: 'Global enterprise', accent: '#e9dfca' },
  { name: 'Microsoft', field: 'Cloud & platforms', accent: '#d6e8ff' },
  { name: 'Mitsubishi', field: 'Industry & mobility', accent: '#e1dcf7' },
  { name: 'Kodak', field: 'Imaging technology', accent: '#ffe4a8' },
  { name: 'Avalon', field: 'Product innovation', accent: '#d9efdf' },
];

function FicusLogo({ inverted = false }: { inverted?: boolean }) {
  return <a className={`px-logo ${inverted ? 'px-logo-inverted' : ''}`} href="#home" aria-label="FicusSoft home">{!inverted && <span className="px-logo-symbol" aria-hidden="true">f</span>}<span>Ficus<strong>soft</strong></span></a>;
}

function Arrow({ className = '' }: { className?: string }) {
  return <span className={`px-arrow ${className}`} aria-hidden="true">↗</span>;
}

// Keep a single tab stop per tablist and activate tabs with standard keys.
function handleTabKeys(event: KeyboardEvent<HTMLDivElement>) {
  const tabs = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const index = tabs.indexOf(event.target as HTMLButtonElement);
  if (index < 0) return;
  const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1
    : event.key === 'ArrowRight' || event.key === 'ArrowDown' ? (index + 1) % tabs.length
    : event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? (index + tabs.length - 1) % tabs.length : -1;
  if (next < 0) return;
  event.preventDefault();
  tabs[next].focus();
  tabs[next].click();
}

export default function PremiumExperience() {
  const [activeService, setActiveService] = useState(0);
  const [activeLab, setActiveLab] = useState(0);
  const [activeClient, setActiveClient] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const page = useRef<HTMLDivElement>(null);
  useScrollReveal(page);
  const glow = useRef<HTMLDivElement>(null);
  const glowFrame = useRef(0);
  const latestPointer = useRef({ x: 0, y: 0 });
  const motion = useRef<MediaQueryList | null>(null);

  useEffect(() => {
    motion.current = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    return () => cancelAnimationFrame(glowFrame.current);
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        document.querySelector<HTMLButtonElement>('.px-menu-toggle')?.focus();
      }
    };
    if (menuOpen) window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  function updatePointer(event: React.PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse' || !motion.current?.matches) return;
    latestPointer.current = { x: event.clientX, y: event.clientY };
    if (glowFrame.current) return;
    const hero = event.currentTarget;
    glowFrame.current = requestAnimationFrame(() => {
      glowFrame.current = 0;
      const bounds = hero.getBoundingClientRect();
      const { x, y } = latestPointer.current;
      if (glow.current) {
        glow.current.style.transform = `translate3d(${x - bounds.left}px, ${y - bounds.top}px, 0)`;
      }
    });
  }

  const service = services[activeService];
  const mode = labModes[activeLab];
  const client = clients[activeClient];

  return <div className="premium-site" id="home" ref={page}>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <div className="px-progress" aria-hidden="true" />

    <div className="px-notice"><a href="#intelligence">Explore applied intelligence <Arrow/></a></div>

    <header className="px-header"><FicusLogo/><button className="px-menu-toggle" aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>{menuOpen ? '×' : '☰'}</button><nav id="primary-navigation" aria-label="Primary navigation" className={menuOpen ? 'px-nav open' : 'px-nav'}><a href="#capabilities" onClick={() => setMenuOpen(false)}>What we do</a><a href="#work" onClick={() => setMenuOpen(false)}>Our work</a><a href="#industries" onClick={() => setMenuOpen(false)}>Who we help</a></nav><a className="px-header-cta" href="#contact">Let’s talk <Arrow/></a></header>

    <main id="main-content" tabIndex={-1}>
    <section className="px-hero px-hero-visual" onPointerMove={updatePointer}><div className="px-hero-image" aria-hidden="true"/><div className="px-hero-shade" aria-hidden="true"/><div className="px-hero-glow" ref={glow} aria-hidden="true"/><div className="px-wrap px-hero-content"><div className="px-kicker"><i/> SILICON VALLEY PRODUCT DEVELOPMENT · GLOBAL TEAMS</div><h1>Bringing tomorrow’s<br/><span>solution, today.</span><i>✳</i></h1><p>Great ideas, brought to life with technology. In weeks, not years.</p><div className="px-actions"><a href="#contact" className="px-btn px-btn-light">Start something good <Arrow/></a><a href="#work" className="px-link">See what we make <span>↓</span></a></div><div className="px-hero-foot" data-reveal><span>California · India · United Kingdom · Italy</span><span>SCROLL TO DISCOVER ↓</span></div></div><div className="px-hero-card" data-reveal><span>THE FICUSSOFT WAY</span><strong>Trust → partnership</strong><i>Technology built together.</i></div></section>

    <section className="px-intro px-wrap"><div className="px-intro-label" data-reveal>ABOUT US · PARTNERING AND TEAMWORK</div><p data-reveal>Technology built by <span>trust</span><br/>and meaningful <em>partnership.</em></p><div className="px-about-source" data-reveal><strong>Specialized product development, with Silicon Valley roots.</strong><p>Headquartered in California’s Silicon Valley, FicusSoft works with specialized teams in India, the United Kingdom, and Italy. Founded by engineers, the company has helped take early solution concepts through to successful exits.</p><p>Client champions guide the goals. FicusSoft works as an extension of their teams to achieve the objective together.</p></div><div className="px-proof-strip" data-stagger><div data-reveal><strong><ScrollCounter value="20" /><span>+</span></strong><small>years of experience</small></div><div data-reveal><strong><ScrollCounter value="25" /><span>+</span></strong><small>qualified, experienced team</small></div><div data-reveal><strong><ScrollCounter value="60" /><span>+</span></strong><small>client solutions</small></div></div></section>

    <section id="capabilities" className="px-capabilities"><div className="px-wrap"><div className="px-section-top" data-reveal><div><span className="px-index">01 / OUR CAPABILITIES</span><h2>Built for the hard parts.</h2></div><p>We bring the right people around the whole problem, not just the easiest piece of it.</p></div><div className="px-services"><div className="px-service-menu" data-stagger role="tablist" onKeyDown={handleTabKeys} aria-label="FicusSoft capabilities">{services.map((item,index) => <button key={item.number} data-reveal role="tab" id={`service-tab-${index}`} aria-controls="service-panel" tabIndex={activeService === index ? 0 : -1} aria-selected={activeService === index} className={activeService === index ? 'px-service-row selected' : 'px-service-row'} onClick={() => setActiveService(index)}><span>{item.number}</span><strong>{item.name}</strong><Arrow/></button>)}</div><article className={`px-service-detail ${service.tone}`} id="service-panel" data-reveal role="tabpanel" aria-labelledby={`service-tab-${activeService}`} tabIndex={0}><div className="px-service-art"><span>{service.number}</span><i>✳</i></div><h3>{service.name}</h3><p>{service.copy}</p><div className="px-chips" data-stagger>{service.tags.map(tag => <span data-reveal key={tag}>{tag}</span>)}</div><a href="#contact" className="px-service-link">Explore this capability <Arrow/></a></article></div></div></section>

    <section id="intelligence" className="px-lab"><div className="px-wrap"><div className="px-lab-top" data-reveal><div><span className="px-index">02 / INTELLIGENCE IN ACTION</span><h2>AI that earns<br/>its place.</h2></div><p>Useful intelligence begins where the real work happens: inside your product, your operations, and the decisions your team makes every day.</p></div><div className="px-lab-tabs" data-stagger role="tablist" onKeyDown={handleTabKeys} aria-label="AI solution demonstrations">{labModes.map((item,index) => <button key={item.name} data-reveal role="tab" id={`lab-tab-${index}`} aria-controls="lab-panel" tabIndex={activeLab === index ? 0 : -1} aria-selected={activeLab === index} className={activeLab === index ? 'active' : ''} onClick={() => setActiveLab(index)}><span>0{index + 1}</span>{item.name}</button>)}</div><div className="px-lab-window" data-reveal id="lab-panel" role="tabpanel" aria-labelledby={`lab-tab-${activeLab}`} tabIndex={0} style={{ '--lab-accent': mode.color } as React.CSSProperties}><div className="px-lab-window-head"><span><i/> {mode.label}</span><span>FICUS / APPLIED INTELLIGENCE</span></div><div className="px-lab-visual" aria-hidden="true"><div className="px-lab-grid"/><div className="px-lab-scan"/><div className="px-lab-target one"/><div className="px-lab-target two"/><div className="px-lab-cross">+</div></div><div className="px-lab-reading"><strong><ScrollCounter value={mode.metric} /></strong><span>{mode.caption}</span></div><div className="px-lab-signals">{mode.chips.map(chip => <span key={chip}>{/^\d/.test(chip) ? <ScrollCounter value={chip} /> : chip}</span>)}</div></div><div className="px-lab-description" data-reveal><p>{mode.description}</p><a href="#contact">Let’s solve something together <Arrow/></a></div></div></section>

    <section id="work" className="px-work px-wrap"><div className="px-section-top" data-reveal><div><span className="px-index">03 / SELECTED WORK</span><h2>Good work leaves a mark.</h2></div><a href="#contact" className="px-view-all">Discuss your challenge <Arrow/></a></div><article className="px-case"><div className="px-case-image" data-reveal style={{ backgroundImage: `url(${IMG.circuit})` }}><div className="px-case-overlay"/><span>SEMICONDUCTOR · PREDICTIVE MAINTENANCE</span></div><div className="px-case-content" data-reveal style={{ background: '#d8eeff' }}><h3>Predictive maintenance in semiconductors.</h3><p>FicusSoft reports a <ScrollCounter value="50%" /> reduction in service costs from using sensor data and its proprietary predictability engine in the semiconductor industry.</p><a href="#contact">Discuss predictive maintenance <Arrow/></a></div></article></section>

    <section className="px-collaboration"><div className="px-collab-image" data-reveal style={{ backgroundImage: `url(${IMG.people})` }}/><div className="px-collab-copy" data-reveal><span className="px-index">THE FICUSSOFT WAY</span><h2>Guided by your goals.<br/>Built as one team.</h2><p>Much of FicusSoft’s success comes from the contribution and guidance of champions inside client organizations. They set the goals; FicusSoft works as an extension of their teams to achieve the objective.</p><a href="mailto:swaroop@ficussoft.com?subject=30-minute%20architecture%20review&amp;body=I%20would%20like%20to%20request%20a%2030-minute%20architecture%20review.%0A%0ASystem%20or%20product%3A%0ATechnical%20decisions%20to%20discuss%3A%0AAvailability%20and%20time%20zone%3A">Request a 30-minute architecture review <Arrow/></a></div></section>

    <section className="px-clients" aria-labelledby="clients-heading"><div className="px-wrap"><div className="px-section-top" data-reveal><div><span className="px-index">04 / OUR CLIENTS</span><h2 id="clients-heading">Trusted names.<br/>Shared ambition.</h2></div><p>Explore a selection of organizations FicusSoft has worked with across products, platforms, and intelligent systems.</p></div><div className="px-client-stage" data-reveal style={{ '--client-accent': client.accent } as React.CSSProperties}><div className="px-client-ghost" aria-hidden="true">{client.name}</div><div className="px-client-count"><span>{String(activeClient + 1).padStart(2, '0')}</span><i/><ScrollCounter value={String(clients.length).padStart(2, '0')} /></div><article className="px-client-focus" id="client-panel" role="tabpanel" aria-labelledby={`client-tab-${activeClient}`} tabIndex={0} key={client.name}><span>{client.field}</span><h3>{client.name}</h3></article><div className="px-client-nav"><button aria-label="Previous client" onClick={() => setActiveClient((activeClient + clients.length - 1) % clients.length)}>←</button><button aria-label="Next client" onClick={() => setActiveClient((activeClient + 1) % clients.length)}>→</button></div></div><div className="px-client-rail" data-stagger role="tablist" onKeyDown={handleTabKeys} aria-label="FicusSoft clients">{clients.map((item,index) => <button key={item.name} data-reveal role="tab" id={`client-tab-${index}`} aria-controls="client-panel" tabIndex={activeClient === index ? 0 : -1} aria-selected={activeClient === index} className={activeClient === index ? 'active' : ''} onFocus={() => setActiveClient(index)} onClick={() => setActiveClient(index)}><i>{String(index + 1).padStart(2, '0')}</i><span>{item.name}</span><b/></button>)}</div></div></section>

    <section id="industries" className="px-industries px-wrap"><div className="px-section-top" data-reveal><div><span className="px-index">05 / WHO WE HELP</span><h2>Semiconductors.</h2></div><p>FicusSoft’s embedded work in semiconductors includes sensor-data capture and predictive maintenance.</p></div></section>

    <section id="contact" className="px-contact"><div className="px-wrap"><div data-reveal><span className="px-index">A GOOD PLACE TO BEGIN</span><h2>What shall we<br/>make <i>matter?</i></h2><p>Tell us what you’re wrestling with. You’ll hear from people who build things, not people reading a script.</p><a href="mailto:swaroop@ficussoft.com?subject=Let%E2%80%99s%20build%20something%20that%20matters" className="px-btn px-btn-white">Start a conversation <Arrow/></a></div><aside data-reveal><span>OR REACH US DIRECTLY</span><a href="mailto:swaroop@ficussoft.com">swaroop@ficussoft.com</a><a href="tel:+15105791838">+1 510 579 1838</a><div>Silicon Valley, California<br/>Working across four countries.</div></aside></div></section>

    </main>
    <footer className="px-footer"><div className="px-wrap"><div className="px-footer-top" data-reveal><FicusLogo inverted/><p>Ideas engineered<br/>into impact.</p><div><a href="#capabilities">Capabilities</a><a href="#work">Our work</a><a href="#industries">Industries</a><a href="/privacy/">Cookie Policy</a></div></div><div className="px-footer-base" data-reveal><span>© {new Date().getFullYear()} FicusSoft. Made with care.</span><span>CALIFORNIA · INDIA · UK · ITALY</span><a href="#home">BACK TO TOP ↑</a></div></div></footer>
  </div>;
}
