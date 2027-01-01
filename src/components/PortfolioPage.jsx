import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import {
  FiArrowDownRight,
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
} from 'react-icons/fi';
import {
  capabilityLanes,
  enterpriseSystems,
  experienceHighlights,
  flagshipBuild,
  githubRepos,
  liveShowcase,
  profile,
  repoFilters,
  services,
  tickerItems,
  trustSignals,
  workflow,
} from '../data/portfolioData';
import AsciiField from './AsciiField';
import BrandMark from './BrandMark';
import CopyEmailButton from './CopyEmailButton';
import FlagshipShowcase from './FlagshipShowcase';
import RepoArchive from './RepoArchive';
import ScrollProgress from './ScrollProgress';
import ServicesSection from './ServicesSection';
import SystemsAccordion from './SystemsAccordion';

gsap.registerPlugin(ScrollTrigger, SplitText);

const NAV_ITEMS = [
  { id: 'featured', label: 'Featured' },
  { id: 'services', label: 'Services' },
  { id: 'systems', label: 'Systems' },
  { id: 'archive', label: 'GitHub' },
  { id: 'capabilities', label: 'Stack' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

function PortfolioPage() {
  const rootRef = useRef(null);
  const progressBarRef = useRef(null);
  const heroRef = useRef(null);
  const heroGlowRef = useRef(null);
  const heroTitleRef = useRef(null);
  const navRef = useRef(null);
  const navIndicatorRef = useRef(null);
  const [activeSection, setActiveSection] = useState('featured');

  // Track visible section for active nav highlight
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -56% 0px',
        threshold: [0.05, 0.25, 0.55],
      },
    );

    const onScrollBottom = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (atBottom) {
        setActiveSection(NAV_ITEMS[NAV_ITEMS.length - 1].id);
      }
    };

    sections.forEach((section) => observer.observe(section));
    window.addEventListener('scroll', onScrollBottom, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollBottom);
    };
  }, []);

  // Compositor-only sliding nav underline (batched reads, then write)
  useEffect(() => {
    const updateIndicator = () => {
      const nav = navRef.current;
      const indicator = navIndicatorRef.current;
      if (!nav || !indicator) return;

      const activeLink = nav.querySelector(`a[data-section="${activeSection}"]`);
      if (!activeLink) {
        indicator.style.opacity = '0';
        return;
      }

      const navRect = nav.getBoundingClientRect();
      const linkRect = activeLink.getBoundingClientRect();
      const x = linkRect.left - navRect.left + 10;
      const width = Math.max(linkRect.width - 20, 10);

      indicator.style.opacity = '1';
      indicator.style.transform = `translate3d(${x}px, 0, 0) scaleX(${width})`;
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator, { passive: true });
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeSection]);

  // GSAP + Lenis motion system gated by prefers-reduced-motion
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      let cancelled = false;
      let heroSplit = null;

      // Single-loop Lenis + ScrollTrigger sync
      const lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
        touchMultiplier: 1.2,
      });

      const onLenisScroll = () => ScrollTrigger.update();
      lenis.on('scroll', onLenisScroll);

      const onTick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);

      // Smooth anchor navigation routed through Lenis
      const onAnchorClick = (event) => {
        const link = event.target.closest('a[href^="#"]');
        if (!link) return;
        const hash = link.getAttribute('href');
        if (!hash || hash === '#') return;
        if (hash === '#top') {
          event.preventDefault();
          lenis.scrollTo(0);
          return;
        }
        const target = document.querySelector(hash);
        if (target) {
          event.preventDefault();
          lenis.scrollTo(target, { offset: -64 });
        }
      };
      root.addEventListener('click', onAnchorClick);

      // Top scroll progress bar
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        });
      }

      // Scroll-scrubbed editorial ticker strip
      gsap.to('.editorial-strip__track', {
        xPercent: -16,
        ease: 'none',
        scrollTrigger: {
          trigger: '.editorial-strip',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      // 60fps GPU-composited pointer orb in hero
      const hero = heroRef.current;
      const glow = heroGlowRef.current;
      let orbHalfW = 288;
      let orbHalfH = 288;
      const xTo = glow ? gsap.quickTo(glow, 'x', { duration: 0.55, ease: 'power3.out' }) : null;
      const yTo = glow ? gsap.quickTo(glow, 'y', { duration: 0.55, ease: 'power3.out' }) : null;

      const onHeroEnter = () => {
        if (!hero || !glow) return;
        hero.classList.add('is-pointer-active');
        orbHalfW = glow.offsetWidth / 2;
        orbHalfH = glow.offsetHeight / 2;
      };

      const onHeroMove = (event) => {
        if (!hero || !xTo || !yTo) return;
        const bounds = hero.getBoundingClientRect();
        xTo(event.clientX - bounds.left - orbHalfW);
        yTo(event.clientY - bounds.top - orbHalfH);
      };

      const onHeroLeave = () => {
        if (!hero || !xTo || !yTo) return;
        hero.classList.remove('is-pointer-active');
        const bounds = hero.getBoundingClientRect();
        xTo(bounds.width * 0.66 - orbHalfW);
        yTo(bounds.height * 0.25 - orbHalfH);
      };

      if (hero) {
        hero.addEventListener('pointerenter', onHeroEnter);
        hero.addEventListener('pointermove', onHeroMove);
        hero.addEventListener('pointerleave', onHeroLeave);
      }

      // Hero entrance timeline
      const startHeroTimeline = () => {
        if (cancelled) return;
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        if (heroTitleRef.current) {
          heroSplit = SplitText.create(heroTitleRef.current, {
            type: 'lines',
            mask: 'lines',
          });
          tl.from(heroSplit.lines, {
            yPercent: 108,
            opacity: 0,
            duration: 0.72,
            stagger: 0.08,
          });
        }

        tl.from(
          '.hero__stagger',
          {
            y: 16,
            autoAlpha: 0,
            duration: 0.52,
            stagger: 0.055,
            clearProps: 'transform',
          },
          '-=0.45',
        ).from(
          '.hero-panel',
          {
            y: 22,
            autoAlpha: 0,
            duration: 0.65,
            clearProps: 'transform',
          },
          '-=0.48',
        );

        ScrollTrigger.refresh();
      };

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(startHeroTimeline);
      } else {
        startHeroTimeline();
      }

      // Batched scroll reveals
      const revealBlocks = gsap.utils.toArray('[data-reveal]');
      if (revealBlocks.length) {
        gsap.set(revealBlocks, { autoAlpha: 0, y: 20 });
        ScrollTrigger.batch(revealBlocks, {
          start: 'top 89%',
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: 0.58,
              ease: 'power3.out',
              stagger: 0.06,
              overwrite: true,
              clearProps: 'transform',
            });
          },
        });
      }

      const revealCards = gsap.utils.toArray('[data-reveal-card]');
      if (revealCards.length) {
        gsap.set(revealCards, { autoAlpha: 0, y: 24 });
        ScrollTrigger.batch(revealCards, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: 0.6,
              ease: 'power3.out',
              stagger: 0.08,
              overwrite: true,
              clearProps: 'transform',
            });
          },
        });
      }

      return () => {
        cancelled = true;
        heroSplit?.revert();
        root.removeEventListener('click', onAnchorClick);
        if (hero) {
          hero.removeEventListener('pointerenter', onHeroEnter);
          hero.removeEventListener('pointermove', onHeroMove);
          hero.removeEventListener('pointerleave', onHeroLeave);
          hero.classList.remove('is-pointer-active');
        }
        lenis.off('scroll', onLenisScroll);
        gsap.ticker.remove(onTick);
        lenis.destroy();
      };
    }, root);

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set('[data-reveal], [data-reveal-card], .hero__stagger, .hero-panel', {
        autoAlpha: 1,
        y: 0,
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <div className="portfolio-shell" ref={rootRef}>
      <ScrollProgress barRef={progressBarRef} />

      <header className="site-header">
        <div className="site-header__inner">
          <a className="site-brand" href="#top">
            <BrandMark />
            <span className="site-brand__text">{profile.name}</span>
          </a>

          <nav className="site-nav" aria-label="Primary" ref={navRef}>
            <span className="site-nav__indicator" ref={navIndicatorRef} aria-hidden="true" />
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                data-section={item.id}
                className={activeSection === item.id ? 'is-active' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            className="header-cta"
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
          >
            <FiGithub />
            <span>@farmanmalik7406</span>
            <FiArrowUpRight />
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero" ref={heroRef}>
          <div className="hero__grid-bg" aria-hidden="true" />
          <div className="hero__pointer-glow" ref={heroGlowRef} aria-hidden="true" />

          <div className="container hero__layout">
            <div className="hero__content">
              <div className="hero__availability hero__stagger">
                <span className="live-dot" aria-hidden="true" />
                <span>Available · {profile.location}</span>
              </div>

              <h1 className="hero__title" ref={heroTitleRef}>
                {profile.firstName}{' '}
                <span className="serif-accent">{profile.lastName}</span>
              </h1>

              <p className="hero__role hero__stagger">{profile.roleLine}</p>
              <p className="hero__summary hero__stagger">{profile.summary}</p>

              <div className="hero__actions hero__stagger">
                <a className="btn btn--primary" href="#featured">
                  <span>Explore selected work</span>
                  <FiArrowDownRight />
                </a>
                <a
                  className="btn btn--ghost"
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FiGithub />
                  <span>GitHub profile</span>
                  <FiArrowUpRight />
                </a>
              </div>
            </div>

            <aside className="hero-panel">
              <div className="hero-panel__header">
                <span className="mono-label">Engineering Snapshot</span>
                <span className="status-badge status-badge--live">2027</span>
              </div>

              <div className="hero-panel__stats">
                {profile.stats.map((stat) => (
                  <div className="metric-item" key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>

              <div className="hero-panel__footer">
                <span className="mono-label">{profile.email}</span>
                <div className="hero-panel__links">
                  <a
                    className="icon-btn"
                    href={profile.links.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                  >
                    <FiGithub />
                  </a>
                  <a
                    className="icon-btn"
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                  >
                    <FiLinkedin />
                  </a>
                  <a
                    className="icon-btn"
                    href={`mailto:${profile.email}`}
                    aria-label="Email"
                  >
                    <FiMail />
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <div className="editorial-strip" aria-hidden="true">
          <div className="editorial-strip__track">
            {[...tickerItems, ...tickerItems].map((item, idx) => (
              <span className="editorial-strip__item" key={`${item}-${idx}`}>
                {item}
              </span>
            ))}
          </div>
        </div>

        <section className="section" id="featured">
          <div className="container">
            <div className="section-heading" data-reveal>
              <div>
                <p className="eyebrow">Featured builds</p>
                <h2>
                  Shipped work, live <span className="serif-accent">demos</span> &amp; tooling.
                </h2>
              </div>
              <p>
                Curated directly from my GitHub and Vercel deployments — spanning 3D automation
                tooling, field-tech brand engineering, and interactive AI interfaces.
              </p>
            </div>

            <FlagshipShowcase project={flagshipBuild} />

            <div className="showcase-grid">
              {liveShowcase.map((project) => (
                <article className="showcase-card" data-reveal-card key={project.id}>
                  <div
                    className={`showcase-card__preview showcase-card__preview--${project.variant}`}
                    aria-hidden="true"
                  >
                    {project.variant === 'nlp' && (
                      <AsciiField
                        cols={44}
                        rows={14}
                        fps={14}
                        seedOffset={2.2}
                        className="ascii-field--nlp"
                      />
                    )}

                    <div className="browser-chrome">
                      <span className="browser-chrome__url">
                        {project.liveUrl.replace('https://', '')}
                      </span>
                      <span className="status-badge status-badge--live">LIVE</span>
                    </div>

                    {project.variant === 'demerzel' ? (
                      <div className="demerzel-stage">
                        <span className="demerzel-stage__mark">DEMERZEL</span>
                        <span className="demerzel-stage__sub">{project.tagline}</span>
                      </div>
                    ) : (
                      <div className="nlp-stage">
                        <span className="mono-label">{project.tagline}</span>
                        <span className="nlp-stage__bar" />
                        <span className="nlp-stage__bar nlp-stage__bar--md" />
                        <span className="nlp-stage__bar nlp-stage__bar--sm" />
                      </div>
                    )}
                  </div>

                  <div className="showcase-card__body">
                    <div className="card-meta-row">
                      <span className="status-badge">{project.badge}</span>
                      <span className="mono-label">{project.eyebrow}</span>
                    </div>

                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>

                    <div className="tag-row">
                      {project.stack.map((tech) => (
                        <span className="mono-tag" key={tech}>
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="card-actions">
                      <a
                        className="btn btn--primary"
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span>Open live site</span>
                        <FiArrowUpRight />
                      </a>
                      {project.repoUrl && (
                        <a
                          className="btn btn--ghost"
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <FiGithub />
                          <span>Source</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="container">
            <div className="section-heading" data-reveal>
              <div>
                <p className="eyebrow">Services</p>
                <h2>
                  How I can <span className="serif-accent">help</span> your team.
                </h2>
              </div>
              <p>
                Available for focused builds, integration architecture, UI/motion redesigns, and
                technical advisory — shipped with clean contracts and production reliability.
              </p>
            </div>

            <ServicesSection items={services} />
          </div>
        </section>

        <section className="section" id="systems">
          <div className="container">
            <div className="section-heading" data-reveal>
              <div>
                <p className="eyebrow">Enterprise systems</p>
                <h2>
                  Architecture built for <span className="serif-accent">scale</span> &amp; uptime.
                </h2>
              </div>
              <p>
                Expand any discipline below to inspect the systems, integration boundaries, and
                production outcomes I deliver across corporate platforms.
              </p>
            </div>

            <SystemsAccordion items={enterpriseSystems} />
          </div>
        </section>

        <section className="section" id="archive">
          <div className="container">
            <div className="section-heading" data-reveal>
              <div>
                <p className="eyebrow">Open source</p>
                <h2>
                  GitHub <span className="serif-accent">archive.</span>
                </h2>
              </div>
              <p>
                Selected public repositories from{' '}
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="repo-link repo-link--accent"
                >
                  github.com/farmanmalik7406
                  <FiArrowUpRight />
                </a>{' '}
                — filter by domain to explore Python, TypeScript, .NET, SQL, and cross-platform builds.
              </p>
            </div>

            <RepoArchive repos={githubRepos} filters={repoFilters} />
          </div>
        </section>

        <section className="section" id="capabilities">
          <div className="container">
            <div className="section-heading" data-reveal>
              <div>
                <p className="eyebrow">Capabilities &amp; stack</p>
                <h2>
                  Tools chosen for <span className="serif-accent">clarity.</span>
                </h2>
              </div>
              <p>
                Frontend precision, dependable backend pipelines, and cloud integrations unified
                under one engineering discipline.
              </p>
            </div>

            <div className="capabilities-matrix" data-reveal>
              {capabilityLanes.map((lane) => {
                const Icon = lane.icon;
                return (
                  <div className="cap-col" key={lane.title}>
                    <div className="cap-col__head">
                      <span className="cap-col__icon">
                        <Icon />
                      </span>
                      <h3>{lane.title}</h3>
                    </div>
                    <p>{lane.description}</p>
                    <div className="tech-grid">
                      {lane.technologies.map((tech) => {
                        const TechIcon = tech.icon;
                        return (
                          <span className="tech-chip" key={tech.name}>
                            <TechIcon />
                            {tech.name}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="container">
            <div className="section-heading" data-reveal>
              <div>
                <p className="eyebrow">Experience &amp; approach</p>
                <h2>
                  Engineering with <span className="serif-accent">intent.</span>
                </h2>
              </div>
              <p>
                Current leadership role paired with the three-part process I bring to every
                product and integration initiative.
              </p>
            </div>

            <div className="about-split">
              {experienceHighlights.map((item) => (
                <div className="experience-block" data-reveal key={item.company}>
                  <div className="experience-block__top">
                    <div>
                      <span className="experience-block__company">{item.company}</span>
                      <h3>{item.role}</h3>
                    </div>
                    <span className="mono-label">{item.period}</span>
                  </div>

                  <ul className="impact-list">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  <div className="signal-row">
                    {trustSignals.map((signal) => {
                      const SignalIcon = signal.icon;
                      return (
                        <span className="signal-tag" key={signal.label}>
                          <SignalIcon />
                          {signal.label}
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}

              <div className="methodology-list" data-reveal>
                {workflow.map((step) => (
                  <div className="method-step" key={step.index}>
                    <span className="method-step__index">{step.index}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container">
            <div className="contact-hero" data-reveal>
              <p className="eyebrow">Start a conversation</p>
              <h2>
                Let&apos;s build something <span className="serif-accent">durable.</span>
              </h2>
              <div className="contact-hero__actions">
                <a className="btn btn--primary" href={`mailto:${profile.email}`}>
                  <FiMail />
                  <span>Send an email</span>
                  <FiArrowUpRight />
                </a>
                <CopyEmailButton email={profile.email} />
                <a
                  className="btn btn--ghost"
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FiLinkedin />
                  <span>LinkedIn</span>
                  <FiArrowUpRight />
                </a>
              </div>
            </div>

            <footer className="site-footer">
              <span>© 2027 {profile.name} · Built with React, GSAP &amp; Lenis</span>
              <div className="site-footer__links">
                <span>
                  <FiMapPin /> {profile.location}
                </span>
                <span>
                  <FiPhone /> {profile.phone}
                </span>
                <a href={profile.links.github} target="_blank" rel="noreferrer">
                  GitHub ↗
                </a>
              </div>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}

export default PortfolioPage;
