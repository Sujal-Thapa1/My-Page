import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaGithub, FaLinkedinIn, FaInstagram } from "react-icons/fa6";
import { FaFilePdf } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const socialLinks = [
  { href: "https://github.com/Sujal-Thapa1", label: "GitHub", Icon: FaGithub },
  {
    href: "https://www.linkedin.com/in/sujal-thapa-47880530b/",
    label: "LinkedIn",
    Icon: FaLinkedinIn,
  },
  {
    href: "https://www.instagram.com/be_uni.que__/",
    label: "Instagram",
    Icon: FaInstagram,
  },
  {
    href: "/sujal-cv-v2.pdf",
    label: "View Résumé",
    Icon: FaFilePdf,
    isResume: true,
  },
];

export default function Hero() {
  const sectionRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const line3Ref = useRef(null);
  const tagRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    /* ── entrance sequence ── */
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

    tl.fromTo(
      line1Ref.current,
      { clipPath: "inset(0 100% 0 0)", opacity: 0 },
      { clipPath: "inset(0 0% 0 0)", opacity: 1, duration: 1.3 },
      0.15,
    )

      .fromTo(
        line2Ref.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2 },
        0.3,
      )

      .fromTo(
        line3Ref.current,
        { clipPath: "inset(0 0 0 100%)", opacity: 0 },
        { clipPath: "inset(0 0 0 0%)", opacity: 1, duration: 1.3 },
        0.4,
      )

      .fromTo(
        tagRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 },
        0.85,
      )

      .fromTo(
        scrollRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.8 },
        1.1,
      );

    /* bouncing scroll dot */
    gsap.to(".hero-scroll-dot", {
      y: 9,
      duration: 1.3,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    });

    /* scroll parallax — image moves up slower */
    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: "bottom top",
      scrub: 2,
      onUpdate: (self) => {
        gsap.set(line1Ref.current, { y: self.progress * -28 });
        gsap.set(line3Ref.current, { y: self.progress * -28 });
      },
    });

    return () => {
      st.kill();
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      style={{
        position: "relative",
        width: "100%",
        minHeight: "100vh",
        background:
          "linear-gradient(180deg,#7698DC 0%,#9fb4e4 22%,#cbd8f0 42%,#e4d5c5 68%,#f0e2d0 84%,#F8E8D5 100%)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}>
      {/* ── MASSIVE text layer ── */}
      {/* LINE 1 : "Sujal" — top-left */}
      <div
        ref={line1Ref}
        className="hero-l1"
        style={{
          position: "absolute",
          top: "14%",
          left: 0,
          right: 0,
          paddingLeft: "4vw",
          zIndex: 2,
          opacity: 0,
          lineHeight: 1,
        }}>
        <span
          style={{
            display: "block",
            fontSize: "clamp(2.5rem,16vw,18rem)",
            fontWeight: 200,
            fontFamily: "'Inter','Helvetica Neue',sans-serif",
            color: "rgba(255,255,255,0.93)",
            letterSpacing: "-0.04em",
            lineHeight: 1.15,
            whiteSpace: "nowrap",
          }}>
          Sujal
        </span>
      </div>

      {/* LINE 2 : "the" — mid, slightly transparent */}
      <div
        ref={line2Ref}
        className="hero-l2"
        style={{
          position: "absolute",
          top: "50%",
          left: "22vw",
          zIndex: 2,
          opacity: 0,
        }}>
        <span
          style={{
            display: "block",
            fontSize: "clamp(2rem,10vw,10rem)",
            fontWeight: 200,
            fontFamily: "'Inter','Helvetica Neue',sans-serif",
            color: "rgba(255,255,255,0.65)",
            letterSpacing: "-0.03em",
            lineHeight: 1.15,
          }}>
          the
        </span>
      </div>

      {/* LINE 3 : "Developer" — right-aligned */}
      <div
        ref={line3Ref}
        className="hero-l3"
        style={{
          position: "absolute",
          top: "57%",
          left: 0,
          right: 0,
          textAlign: "right",
          paddingRight: "2vw",
          zIndex: 2,
          opacity: 0,
          lineHeight: 1,
        }}>
        <span
          style={{
            display: "inline-block",
            fontSize: "clamp(2.5rem,16vw,18rem)",
            fontWeight: 200,
            fontFamily: "'Inter','Helvetica Neue',sans-serif",
            color: "rgba(255,255,255,0.93)",
            letterSpacing: "-0.04em",
            lineHeight: 1.15,
            whiteSpace: "nowrap",
          }}>
          Developer
        </span>
      </div>

      {/* ── BOTTOM-LEFT TAGLINE — ZJ's exact detail ── */}
      <div
        ref={tagRef}
        style={{
          position: "absolute",
          bottom: "8%",
          left: "4vw",
          zIndex: 20,
          display: "flex",
          alignItems: "flex-start",
          gap: 16,
          opacity: 0,
          maxWidth: 300,
        }}>
        <div
          style={{
            width: 1,
            minHeight: 56,
            background: "rgba(40,60,140,0.3)",
            flexShrink: 0,
            marginTop: 4,
          }}
        />
        <div>
          <p
            style={{
              fontSize: 14,
              fontWeight: 400,
              fontFamily: "'Inter','Helvetica Neue',sans-serif",
              color: "rgba(25,35,80,0.72)",
              lineHeight: 1.55,
              letterSpacing: "0.01em",
            }}>
            Cloud Computing &amp; Full-Stack Development,
            <br />
            AI Exploration &amp; Scalable System Design
          </p>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              marginTop: 18,
            }}></div>
        </div>
      </div>

      {/* ── SOCIAL LINKS — floating right rail ── */}
      <div
        aria-label="Social profiles"
        className="hero-socials"
        style={{
          position: "absolute",
          top: "43%",
          right: "3.5vw",
          zIndex: 20,
          transform: "translateY(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
        }}>
        {socialLinks.map(({ href, label, Icon, isResume }) => (
          <a
            key={label}
            className="hero-social-link"
            href={href}
            target="_blank"
            rel={isResume ? undefined : "noreferrer"}
            aria-label={label}
            title={label}
            style={{
              width: 42,
              height: 42,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "rgba(25,35,80,0.78)",
              background: "rgba(255,255,255,0.28)",
              border: "1px solid rgba(255,255,255,0.38)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              boxShadow: "0 8px 24px rgba(30,40,100,0.10)",
              textDecoration: "none",
              transition:
                "transform .25s ease, background .25s ease, color .25s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateX(-6px)";
              e.currentTarget.style.background = "rgba(255,255,255,0.82)";
              e.currentTarget.style.color = "rgba(20,30,80,0.95)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateX(0)";
              e.currentTarget.style.background = "rgba(255,255,255,0.28)";
              e.currentTarget.style.color = "rgba(25,35,80,0.78)";
            }}>
            <Icon style={{ fontSize: 17 }} />
            <span className="hero-social-label">{label}</span>
          </a>
        ))}
      </div>

      {/* ── SCROLL INDICATOR — bottom-right ── */}
      <div
        ref={scrollRef}
        style={{
          position: "absolute",
          bottom: "8%",
          right: "4vw",
          zIndex: 20,
          opacity: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
        }}>
        <div
          style={{
            width: 22,
            height: 36,
            borderRadius: 99,
            border: "1.5px solid rgba(30,40,100,0.32)",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "center",
            padding: "5px 0",
          }}>
          <div
            className="hero-scroll-dot"
            style={{
              width: 4,
              height: 4,
              borderRadius: "50%",
              background: "rgba(30,40,100,0.45)",
            }}
          />
        </div>
        <span
          style={{
            fontSize: 8,
            fontWeight: 600,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "rgba(30,40,100,0.45)",
            writingMode: "vertical-rl",
          }}>
          Scroll
        </span>
      </div>
    </section>
  );
}
