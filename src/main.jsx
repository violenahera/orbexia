import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const navItems = [
  ['Qué hacemos', 'que-hacemos'],
  ['Cómo trabajamos', 'framework'],
  ['Framework', 'framework'],
  ['Casos', 'casos'],
  ['Nosotros', 'nosotros'],
  ['Contacto', 'contacto'],
];

const challengeCards = [
  {
    icon: 'process',
    title: 'Las organizaciones crecen mas rápido que sus procesos.',
    text: 'La falta de estructura y optimización genera ineficiencias, retrabajo y pérdida de oportunidades.',
  },
  {
    icon: 'strategy',
    title: 'La tecnología se implementa sin estrategia.',
    text: 'Las inversiones no generan el impacto esperado y los equipos no logran adoptarla ni aprovecharla.',
  },
  {
    icon: 'innovation',
    title: 'La innovacion no siempre genera resultados.',
    text: 'La falta de validación, seguimiento y mejora continua impide escalar lo que realmente funciona.',
  },
];

const frameworkSteps = [
  ['Diagnosticar', 'Entendemos tu negocio, desafíos y oportunidades.'],
  ['Disenar', 'Creamos la estrategia, el plan y las soluciones que generan impacto.'],
  ['Implementar', 'Ejecutamos con agilidad soluciones tecnológicas y de negocio.'],
  ['Validar', 'Aseguramos calidad, rendimiento y adopción en cada entrega.'],
  ['Optimizar', 'Medimos, analizamos y mejoramos continuamente los resultados.'],
  ['Escalar', 'Impulsamos el crecimiento sostenible y la innovacion de tu organizacion.'],
];

const pillars = [
  {
    name: 'Strategy',
    accent: 'blue',
    icon: 'target',
    text: 'Diseñamos el camino para transformar tu organización.',
    items: ['Consultoría estratégica', 'Diagnóstico empresarial', 'Roadmaps de transformación', 'Optimización de procesos'],
  },
  {
    name: 'Build',
    accent: 'cyan',
    icon: 'layers',
    text: 'Construimos soluciones tecnológicas y capacidades que generan valor.',
    items: ['Automatización', 'Inteligencia Artificial', 'Integraciones', 'Desarrollo de soluciones'],
  },
  {
    name: 'Validate',
    accent: 'purple',
    icon: 'shield',
    text: 'Garantizamos calidad, rendimiento y confiabilidad en cada iniciativa.',
    items: ['QA & Software Testing', 'Performance Engineering', 'Relampo', 'IRIS Framework'],
  },
  {
    name: 'Optimize',
    accent: 'orange',
    icon: 'chart',
    text: 'Convertimos datos en mejora continua y eficiencia operacional.',
    items: ['KPIs y dashboards', 'Mejora continua', 'Reduccion de costos', 'Productividad operacional'],
  },
  {
    name: 'Grow',
    accent: 'green',
    icon: 'growth',
    text: 'Impulsamos el crecimiento del negocio y el desarrollo de capacidades.',
    items: ['Formacion empresarial', 'Go To Market', 'IA aplicada a ventas', 'Product Management'],
  },
];

const cases = [
  {
    eyebrow: 'Automatización',
    title: 'Automatización inteligente de procesos administrativos',
    text: 'Reducimos tiempos operativos y eliminamos errores manuales en la recepción, validacion y gestión documental.',
  },
  {
    eyebrow: 'Inteligencia artificial',
    title: 'IA aplicada al procesamiento documental',
    text: 'Implementamos soluciones de IA para clasificar, extraer y analizar información crítica con mayor velocidad y precisión.',
  },
  {
    eyebrow: 'Performance',
    title: 'Optimización del rendimiento de plataformas',
    text: 'Mejoramos la capacidad, estabilidad y confiabilidad de plataformas criticas mediante performance engineering.',
  },
];

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 },
    );

    document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
    return () => revealObserver.disconnect();
  }, []);

  useEffect(() => {
    const sectionIds = ['hero', 'que-hacemos', 'framework', 'pilares', 'casos', 'nosotros', 'contacto'];
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: '-18% 0px -62% 0px', threshold: [0.15, 0.35, 0.55] },
    );

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    });

    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      sectionObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <Header activeSection={activeSection} menuOpen={menuOpen} setMenuOpen={setMenuOpen} closeMenu={closeMenu} scrolled={scrolled} />
      <main>
        <Hero />
        <Challenges />
        <Framework />
        <Pillars />
        <Cases />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function Header({ activeSection, menuOpen, setMenuOpen, closeMenu, scrolled }) {
  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a className="brand" href="#hero" aria-label="OrbexIA inicio" onClick={closeMenu}>
          <img src="/assets/logo-orbexia.svg" alt="OrbexIA" />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Cerrar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Navegacion principal">
          {navItems.map(([label, id]) => (
            <a key={`${label}-${id}`} className={activeSection === id ? 'is-active' : ''} href={`#${id}`} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a className="nav-cta" href="#contacto" onClick={closeMenu}>
            Agenda una consultoria
          </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="hero" className="hero section-pad">
      <div className="container hero-grid">
        <div className="hero-copy reveal">
          <p className="eyebrow">Orbexia Consulting</p>
          <h1>
            Transformamos organizaciones para <span>crecer, innovar y competir</span> en un mundo impulsado por la tecnología.
          </h1>
          <p className="hero-subtitle">
            Acompañamos a empresas y emprendedores desde la estrategia hasta la ejecución, integrando inteligencia artificial,
            tecnología, ingeniería de calidad y optimización continua para generar resultados medibles y sostenibles.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#contacto">
              Agenda una consultoría
            </a>
            <a className="button secondary" href="#framework">
              Conoce nuestro framework
            </a>
          </div>
        </div>
        <OrbitalVisual />
      </div>
    </section>
  );
}

function OrbitalVisual() {
  const nodes = useMemo(
    () => ['Estrategia', 'Tecnología', 'Inteligencia Artificial', 'Calidad', 'Optimización', 'Crecimiento'],
    [],
  );

  return (
    <div className="orbital-wrap reveal" aria-label="Sistema de transformación OrbexIA">
      <div className="orbital-system">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="orbit orbit-three" />
        <div className="orbital-core">
          <strong>OrbexIA</strong>
          <span>Transformation System</span>
        </div>
        {nodes.map((node, index) => (
          <div className={`orbit-node node-${index + 1}`} key={node}>
            {node}
          </div>
        ))}
      </div>
    </div>
  );
}

function Challenges() {
  return (
    <section id="que-hacemos" className="section-pad section-dark">
      <div className="container">
        <div className="section-heading reveal">
          <p className="eyebrow light">Los desafíos que enfrentan las organizaciones</p>
          <h2>El crecimiento trae nuevos retos</h2>
        </div>
        <div className="challenge-list">
          {challengeCards.map((card, index) => (
            <article className="challenge-card reveal" style={{ '--delay': `${index * 90}ms` }} key={card.title}>
              <Icon name={card.icon} />
              <div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Framework() {
  return (
    <section id="framework" className="section-pad">
      <div className="container">
        <div className="section-heading centered reveal">
          <p className="eyebrow">Nuestro enfoque</p>
          <h2>Orbexia Transformation Framework™</h2>
          <p>Una metodología integral para diagnosticar, disenar, implementar, validar, optimizar y escalar tu negocio.</p>
        </div>
        <div className="process-line">
          {frameworkSteps.map(([title, text], index) => (
            <article className="process-step reveal" style={{ '--delay': `${index * 70}ms` }} key={title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pillars() {
  return (
    <section id="pilares" className="section-pad section-dark pillars-section">
      <div className="container">
        <div className="section-heading reveal">
          <p className="eyebrow light">Nuestras capacidades</p>
          <h2>Cinco pilares que generan impacto</h2>
          <p>Integramos estrategia, tecnologia, calidad, optimizacion y crecimiento en un solo modelo de transformacion.</p>
        </div>
        <div className="pillars-grid">
          {pillars.map((pillar, index) => (
            <article className={`pillar-card reveal accent-${pillar.accent}`} style={{ '--delay': `${index * 80}ms` }} key={pillar.name}>
              <Icon name={pillar.icon} />
              <h3>{pillar.name}</h3>
              <p>{pillar.text}</p>
              <ul>
                {pillar.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Cases() {
  return (
    <section id="casos" className="section-pad">
      <div className="container">
        <div className="section-heading centered reveal">
          <p className="eyebrow">Impacto real</p>
          <h2>Casos de transformacion</h2>
          <p>Ejemplos de como Orbexia puede convertir desafios operativos y tecnologicos en resultados medibles.</p>
        </div>
        <div className="cases-grid">
          {cases.map((item, index) => (
            <article className="case-card reveal" style={{ '--delay': `${index * 90}ms` }} key={item.title}>
              <div className={`case-visual case-${index + 1}`} aria-hidden="true">
                <span>{item.eyebrow}</span>
              </div>
              <div className="case-content">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="nosotros" className="section-pad section-dark about-section">
      <div className="container about-grid">
        <div className="reveal">
          <p className="eyebrow light">Quienes somos</p>
          <h2>Conectamos estrategia, tecnologia y personas para generar resultados reales.</h2>
          <p>
            En Orbexia creemos que la transformacion no es un proyecto, es un viaje. Combinamos metodologia, experiencia y tecnologia
            para acompañar a nuestros clientes en cada etapa: desde el diagnostico hasta la optimizacion y el crecimiento sostenible.
          </p>
          <a className="button light-button" href="#contacto">
            Conoce mas sobre nosotros
          </a>
        </div>
        <div className="mission-card reveal">
          <div className="mission-lines" aria-hidden="true" />
          <p>Nuestra mision</p>
          <h3>Acompañar a organizaciones y emprendedores a transformar sus desafios en oportunidades de crecimiento sostenible.</h3>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contacto" className="section-pad contact-section">
      <div className="container contact-grid">
        <div className="reveal">
          <p className="eyebrow">Agenda una sesion estrategica</p>
          <h2>¿Listo para transformar tu organizacion?</h2>
          <p>Agenda una sesion estrategica y descubramos juntos como podemos ayudarte a alcanzar tus objetivos.</p>
          <a className="button primary" href="mailto:info@orbexia.com?subject=Agenda%20una%20consultoria%20OrbexIA">
            Agenda una consultoria
          </a>
          <small>Respuesta en menos de 24 horas.</small>
        </div>
        <form className="contact-form reveal" aria-label="Formulario de contacto">
          <label>
            Nombre
            <input type="text" name="name" autoComplete="name" placeholder="Tu nombre" />
          </label>
          <label>
            Empresa
            <input type="text" name="company" autoComplete="organization" placeholder="Nombre de la empresa" />
          </label>
          <label>
            Email
            <input type="email" name="email" autoComplete="email" placeholder="tu@email.com" />
          </label>
          <label>
            ¿Que necesitas transformar?
            <textarea name="message" rows="5" placeholder="Procesos, tecnologia, IA, calidad, crecimiento..." />
          </label>
          <button type="button" className="button primary form-button" aria-label="Enviar solicitud de consultoria">
            Enviar solicitud
          </button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img src="/assets/logo-orbexia-negative.svg" alt="OrbexIA" />
          <p>
            Consultoria de transformacion empresarial que integra estrategia, tecnologia, inteligencia artificial y excelencia operacional
            para generar resultados medibles.
          </p>
        </div>
        <FooterColumn title="Framework" items={['Strategy', 'Build', 'Validate', 'Optimize', 'Grow']} />
        <FooterColumn title="Soluciones" items={['Emprendedores', 'PyMES', 'Empresas consolidadas', 'Corporativos / Instituciones']} />
        <div>
          <h3>Contacto</h3>
          <ul>
            <li>
              <a href="mailto:info@orbexia.com">info@orbexia.com</a>
            </li>
            <li>
              <a href="tel:+50760000000">+507 6000-0000</a>
            </li>
            <li>Panama, Republica de Panama</li>
            <li>
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, items }) {
  return (
    <div>
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function Icon({ name }) {
  const common = { width: 28, height: 28, viewBox: '0 0 28 28', fill: 'none', 'aria-hidden': true };
  const paths = {
    process: (
      <>
        <path d="M7 8h14M7 14h10M7 20h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M4 8h.1M4 14h.1M4 20h.1" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </>
    ),
    strategy: (
      <>
        <circle cx="14" cy="14" r="9" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="14" cy="14" r="3.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M20.5 7.5 14 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </>
    ),
    innovation: (
      <>
        <path d="M10 22h8M11 18h6M9 12.5a5 5 0 1 1 10 0c0 2.2-1.5 3.5-2.4 4.5h-5.2C10.5 16 9 14.7 9 12.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 3v2M5 12h2M21 12h2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </>
    ),
    target: (
      <>
        <path d="M14 24c5.5 0 10-4.5 10-10S19.5 4 14 4 4 8.5 4 14s4.5 10 10 10Z" stroke="currentColor" strokeWidth="1.8" />
        <path d="M14 19a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM14 14l7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </>
    ),
    layers: (
      <>
        <path d="m14 4 10 5-10 5L4 9l10-5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="m6.5 14 7.5 3.8 7.5-3.8M6.5 19l7.5 3.8 7.5-3.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
    shield: <path d="M14 3.5 22 7v6.2c0 5.1-3.2 9.5-8 11.3-4.8-1.8-8-6.2-8-11.3V7l8-3.5ZM10.5 14l2.4 2.4 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />,
    chart: (
      <>
        <path d="M5 23V5M5 23h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="m8 18 4-4 3 2 6-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
    growth: (
      <>
        <path d="M5 21h18M8 18v-5M14 18V8M20 18v-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="m7 10 5-5 4 4 5-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  };

  return <svg {...common}>{paths[name]}</svg>;
}

createRoot(document.getElementById('root')).render(<App />);
