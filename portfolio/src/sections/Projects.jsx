import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ─── Project Data — adapted to ZJ "Solutions" card pattern ─── */
const projects = [
  {
    sector: "Transportation",
    title: "MSU Shuttle Service",
    desc: "A smart campus transportation management system for faculty, admins and drivers — real-time tracking, booking, and route optimisation.",
    image: "/images/msu-shuttle.png",
    link: "https://github.com/orgs/MSU-Shuttle-Service/repositories",
    status: "In Progress",
  },
  {
    sector: "Education",
    title: "MSU CSE Department Website",
    desc: "Official website for the CSE Department: academics, faculty directory, research highlights and event calendar — built with React & Vite.",
    image: "/images/cse-website.jpeg",
    link: "https://github.com/msu-scse/scse-website",
    status: "In Progress",
  },
  {
    sector: "Creative Tools",
    title: "Gradient Color Maker",
    desc: "A browser-based gradient generator: live CSS output, copy-to-clipboard, and real-time preview — showcasing clean React state management.",
    image: "/images/gradient-maker.png",
    link: "https://github.com/Sujal-Thapa1/React-Projects",
    status: "Completed",
  },
];

const ProjectCard = ({ project }) => (
  <article className="proj-slide-card">
    <a
      className="proj-card-image"
      href={project.link}
      target="_blank"
      rel="noreferrer"
      aria-label={`View ${project.title} on GitHub`}
    >
      <img src={project.image} alt={project.title} />
    </a>
    <div className="proj-card-info">
      <div className="proj-card-heading">
        <h3>{project.title}</h3>
        <div className="proj-card-tags">
          <span>{project.sector}</span>
          <span className={`proj-status ${project.status === "Completed" ? "is-complete" : ""}`}>
            {project.status}
          </span>
        </div>
      </div>
      <div className="proj-card-bottom">
        <p>{project.desc}</p>
        <a href={project.link} target="_blank" rel="noreferrer" aria-label={`View ${project.title} project`}>
          <span>View project</span>
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 17 17 7M7 7h10v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </div>
  </article>
);

/* ─── Main Projects section ─── */
export default function Projects() {
  const secRef    = useRef(null);
  const introRef  = useRef(null);
  const sliderRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const projectScrollTriggerRef = useRef(null);

  const scrollToProject = (index) => {
    const scrollTrigger = projectScrollTriggerRef.current;
    if (scrollTrigger && window.innerWidth >= 1024) {
      const projectCard = viewportRef.current?.querySelectorAll(".proj-slide-card")[index];
      const track = trackRef.current;
      const distance = Math.max(1, track.scrollWidth - viewportRef.current.clientWidth);
      const cardOffset = projectCard && track
        ? projectCard.getBoundingClientRect().left - track.getBoundingClientRect().left
        : 0;
      const progress = gsap.utils.clamp(0, 1, cardOffset / distance);
      const target = scrollTrigger.start + (scrollTrigger.end - scrollTrigger.start) * progress;
      if (window.lenis) window.lenis.scrollTo(target, { duration: 0.8 });
      else window.scrollTo({ top: target, behavior: "smooth" });
      return;
    }

    const viewport = viewportRef.current;
    const targetCard = viewport?.querySelectorAll(".proj-slide-card")[index];
    if (viewport && targetCard) {
      const offset = targetCard.getBoundingClientRect().left - viewport.getBoundingClientRect().left;
      viewport.scrollTo({ left: viewport.scrollLeft + offset, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* Big intro text reveal */
      gsap.fromTo(
        introRef.current.querySelectorAll(".proj-reveal"),
        { clipPath: "inset(0 0 100% 0)", y: 20, opacity: 0 },
        {
          clipPath: "inset(0 0 0% 0)", y: 0, opacity: 1,
          stagger: 0.12, duration: 1.3, ease: "expo.out",
          scrollTrigger: { trigger: introRef.current, start: "top 82%", once: true },
        }
      );

      /* Slider fade-in */
      gsap.fromTo(sliderRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1.2, ease: "expo.out",
          scrollTrigger: { trigger: sliderRef.current, start: "top 88%", once: true },
        }
      );
    }, secRef.current);

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const distance = () => Math.max(
        0,
        viewportRef.current.scrollWidth - viewportRef.current.clientWidth,
      );

      const horizontalTween = gsap.to(trackRef.current, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: secRef.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onRefresh(self) {
            projectScrollTriggerRef.current = self;
          },
          onKill() {
            projectScrollTriggerRef.current = null;
          },
        },
      });

      projectScrollTriggerRef.current = horizontalTween.scrollTrigger;
      return () => {
        projectScrollTriggerRef.current = null;
      };
    });

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  /* Build flat slide array: [img, text, img, text, ...] */
  return (
    <section
      ref={secRef}
      className="project-section"
      style={{
        background: "transparent",   /* StackCard wrapper provides #0f0f11 bg */
        height: "100vh",
        minHeight: 720,
        padding: "52px 0 24px",
        overflow: "hidden",
        color: "#ffffff",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
      }}
    >
      <div className="proj-layout">
        <div className="proj-showcase">
          {/* ─── Horizontal project track, including the intro panel ─── */}
          <div ref={sliderRef} className="proj-slider" style={{ opacity: 0 }}>
        {/* Horizontal project track */}
        <div
          ref={viewportRef}
          data-cursor="drag"
          style={{ overflow: "hidden" }}
          className="proj-embla-viewport"
        >
          <div ref={trackRef} className="proj-track" style={{
            display: "flex",
            gap: 40,
            userSelect: "none",
          }}>
            <div ref={introRef} className="proj-intro-panel">
              <span className="proj-reveal proj-eyebrow">Portfolio</span>
              <h2 className="proj-reveal proj-heading">Selected<br />Projects</h2>
              <p className="proj-reveal proj-intro-copy">
                A selection of products and platforms I’ve helped build, from
                campus mobility and education to creative developer tools.
              </p>
            </div>
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </div>

      {/* ─── Slide counter ─── */}
      <div className="proj-counter" style={{
        margin: "16px 0 0",
        padding: "0",
        display: "flex", alignItems: "center", gap: 16,
      }}>
        {projects.map((_, i) => (
          <button key={i} type="button" onClick={() => scrollToProject(i)}
            aria-label={`Go to project ${i + 1}`}
            style={{
              width: 32, height: 2,
              background: "rgba(255,255,255,0.25)",
              cursor: "pointer",
              transition: "background .2s, width .3s",
              border: 0,
              padding: 0,
            }}
            onMouseEnter={e => { e.currentTarget.style.background="#fff"; e.currentTarget.style.width="48px"; }}
            onMouseLeave={e => { e.currentTarget.style.background="rgba(255,255,255,0.25)"; e.currentTarget.style.width="32px"; }}
          />
        ))}
      </div>
      </div>
      </div>

      <style>{`
        .proj-layout {
          width: 100%;
          margin: auto;
        }
        .proj-intro-panel {
          flex: 0 0 clamp(300px, 32vw, 420px);
          height: min(580px, 66vh);
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: center;
          gap: 24px;
          padding: 28px 8px 28px max(40px, calc((100vw - 1240px) / 2));
        }
        .proj-eyebrow {
          color: rgba(255,255,255,.42);
          font-size: 11px;
          font-weight: 500;
          letter-spacing: .14em;
          text-transform: uppercase;
        }
        .proj-heading {
          color: rgba(255,255,255,.94);
          font-size: clamp(2.8rem, 4vw, 4.2rem);
          font-weight: 300;
          letter-spacing: -.055em;
          line-height: 1.02;
        }
        .proj-intro-copy {
          max-width: 340px;
          color: rgba(255,255,255,.58);
          font-size: clamp(1rem, 1.3vw, 1.2rem);
          font-weight: 300;
          letter-spacing: -.01em;
          line-height: 1.75;
        }
        .proj-showcase {
          min-width: 0;
        }
        .proj-slider {
          width: 100%;
          min-width: 0;
        }
        .proj-counter {
          width: 100%;
        }
        .proj-track {
          width: max-content;
        }
        .proj-slide-card {
          flex: 0 0 clamp(600px, 62vw, 844px);
          height: min(700px, 78vh);
          display: flex;
          flex-direction: column;
          overflow: visible;
          border: 0;
          background: transparent;
        }
        .proj-card-image {
          height: 78%;
          min-height: 0;
          flex: 0 0 78%;
          position: relative;
          display: block;
          overflow: hidden;
          border-radius: 14px;
          background: #22232a;
        }
        .proj-card-image img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          transition: transform .7s cubic-bezier(.2,.7,.2,1);
        }
        .proj-card-image:hover img,
        .proj-card-image:focus-visible img {
          transform: scale(1.035);
        }
        .proj-card-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          padding-top: 22px;
        }
        .proj-status,
        .proj-card-tags > span:first-child {
          padding: 7px 11px;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 999px;
          background: rgba(255,255,255,0.08);
          color: rgba(255,255,255,0.72);
          font-size: 10px;
          font-weight: 500;
          letter-spacing: .02em;
        }
        .proj-status.is-complete {
          color: #b9eccb;
          border-color: rgba(185,236,203,.35);
        }
        .proj-card-info {
          min-height: 0;
          flex: 1;
          display: flex;
          flex-direction: column;
          padding: 0 2px;
        }
        .proj-card-tags {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }
        .proj-card-info h3 {
          margin: 0;
          color: rgba(255,255,255,.94);
          font-size: clamp(1.5rem, 2vw, 1.85rem);
          font-weight: 300;
          letter-spacing: -.035em;
          line-height: 1.18;
        }
        .proj-card-bottom {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 24px;
          padding-top: 12px;
        }
        .proj-card-bottom p {
          max-width: 620px;
          color: rgba(255,255,255,.55);
          font-size: 14px;
          font-weight: 300;
          line-height: 1.65;
        }
        .proj-card-bottom a {
          flex: 0 0 auto;
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: rgba(255,255,255,.78);
          font-size: 12px;
          text-decoration: none;
          transition: color .2s ease, gap .2s ease;
        }
        .proj-card-bottom a:hover {
          gap: 13px;
          color: #fff;
        }
        @media(max-width:900px){
          .proj-intro-panel { padding-left:28px; }
        }
        @media(min-width:1024px) and (max-height:820px){
          .project-section{ padding-top:32px !important; padding-bottom:14px !important; }
          .proj-slide-card{ height:min(640px,72vh); }
          .proj-counter{ margin-top:10px !important; }
        }
        @media(max-width:1023px), (prefers-reduced-motion: reduce){
          .project-section{ height:auto !important; min-height:100vh; }
          .proj-layout {
            width:100%;
          }
          .proj-track {
            flex-direction:column;
            width:100%;
            padding:0 24px;
            gap:24px !important;
          }
          .proj-intro-panel {
            flex:auto;
            width:100%;
            height:auto;
            padding:0;
            gap:16px;
          }
          .proj-embla-viewport{
            overflow-x:auto !important;
            overflow-y:hidden !important;
            padding:0 24px !important;
            scroll-snap-type:x mandatory;
            scrollbar-width:none;
            -webkit-overflow-scrolling:touch;
          }
          .proj-embla-viewport::-webkit-scrollbar{ display:none; }
          .proj-slide-card{ scroll-snap-align:start; }
          .proj-counter { width:calc(100% - 48px); margin-left:24px !important; }
        }
        @media(max-width:640px){
          .project-section{ padding:100px 0 48px !important; }
          .proj-heading br { display:none; }
          .proj-slide-card {
            flex-basis:82vw;
            height: min(640px, 155vw);
          }
          .proj-card-image { height:68%; flex-basis:68%; border-radius:10px; }
          .proj-card-heading { align-items:flex-start; flex-direction:column; gap:12px; padding-top:16px; }
          .proj-card-info h3 { font-size:1.35rem; }
          .proj-card-bottom { gap:12px; }
          .proj-card-bottom p { font-size:12px; }
          .proj-card-bottom a span { display:inline; }
          .proj-embla-viewport { padding-left:16px !important; }
          .proj-counter { width:calc(100% - 32px); margin-left:16px !important; }
        }
      `}</style>
    </section>
  );
}
