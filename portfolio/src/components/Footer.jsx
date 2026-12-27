import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FaLinkedinIn, FaGithub, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const socials = [
  { href: "https://www.linkedin.com/in/sujal-thapa-47880530b/", Icon: FaLinkedinIn, label: "LinkedIn" },
  { href: "https://github.com/Sujal-Thapa1", Icon: FaGithub, label: "GitHub" },
  { href: "https://www.instagram.com/be_uni.que__/", Icon: FaInstagram, label: "Instagram" },
  { href: "https://x.com/SujalThapa304", Icon: FaXTwitter, label: "X (Twitter)" },
];

export default function Footer() {
  const secRef = useRef(null);
  const bigRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(bigRef.current,
        { clipPath: "inset(0 0 100% 0)", y: 24, opacity: 0 },
        {
          clipPath: "inset(0 0 0% 0)", y: 0, opacity: 1, duration: 1.3, ease: "expo.out",
          scrollTrigger: { trigger: bigRef.current, start: "top bottom-=20", once: true },
          clearProps: "clipPath"
        });
    }, secRef.current);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={secRef} style={{
      background: "#090a0f",
      color: "#ffffff",
      padding: "76px 0 0",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Thin top accent */}
      <div style={{
        position: "absolute", top: 0, left: 40, right: 40,
        height: 1, background: "rgba(255,255,255,0.07)",
      }} />

      <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 5vw" }}>
        <div className="footer-connect">
          <p>Let’s connect</p>
          <div className="footer-social-row" aria-label="Social profiles">
            {socials.map(({ href, Icon, label }) => (
              <a key={href} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                {React.createElement(Icon)}
              </a>
            ))}
          </div>
        </div>

        <div className="footer-grid">
          <div className="footer-column footer-explore">
            <p className="footer-column-title">Explore</p>
            <div className="footer-explore-links">
              {[
                ["Home", "#home"],
                ["About", "#about"],
                ["Skills", "#skills"],
                ["Experience", "#experience"],
                ["Education", "#education"],
                ["Projects", "#projects"],
                ["Contact", "#contact"],
                ["Blog", "/blog"],
              ].map(([text, href]) => (
                <a key={text} href={href} onClick={(e) => {
                  e.preventDefault();
                  if (href.startsWith("#")) {
                    const scrollToSection = () => {
                      const target = document.querySelector(href);
                      if (!target) return;
                      if (window.lenis) window.lenis.scrollTo(target, { offset: 0, duration: 1.2 });
                      else target.scrollIntoView({ behavior: "smooth" });
                    };
                    if (window.location.pathname === "/") scrollToSection();
                    else {
                      navigate("/");
                      setTimeout(scrollToSection, 350);
                    }
                  } else {
                    navigate(href);
                    window.scrollTo(0, 0);
                  }
                }}>
                  {text}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-column footer-contact">
            <p className="footer-column-title">Contact</p>
            <div className="footer-column-links">
              {[
                { label: "Email", values: ["sujalmangar304@gmail.com", "contact@sujalthapa.com"] },
                { label: "Phone", values: ["+91 9339271036"] },
                { label: "Address", values: ["Kalimpong, West Bengal"] },
              ].map(({ label, values }) => (
                <div className="footer-contact-item" key={label}>
                  <span className="footer-contact-label">{label}</span>
                  {values.map((value) => (
                    <span className="footer-contact-value" key={value}>{value}</span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="footer-column footer-presence">
            <p className="footer-column-title">Presence</p>
            <div className="footer-column-links">
              {socials.map(({ href, Icon, label }) => (
                <a key={href} href={href} target="_blank" rel="noreferrer">
                  {React.createElement(Icon)}
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

      </div>

      <div ref={bigRef} className="footer-grow-wrap" aria-hidden="true">
        <h2 className="footer-grow">GROW</h2>
      </div>

      <div className="footer-bottom">
        <p>© 2025 Sujal Thapa — All rights reserved</p>
        <p>Built with ❤️ by Sujal Thapa</p>
      </div>

      <style>{`
        .footer-connect { text-align:center; margin-bottom:76px; }
        .footer-connect > p { margin:0 0 20px; color:rgba(255,255,255,.76); font-size:14px; }
        .footer-social-row { display:flex; justify-content:center; align-items:center; gap:22px; }
        .footer-social-row a { color:rgba(255,255,255,.56); font-size:22px; transition:color .2s, transform .2s; }
        .footer-social-row a:hover { color:#fff; transform:translateY(-3px); }
        .footer-grid { display:grid; grid-template-columns:repeat(5,minmax(0,1fr)); gap:32px; padding-bottom:54px; border-bottom:1px solid rgba(255,255,255,.08); }
        .footer-explore { grid-column:span 2; }
        .footer-explore-links { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); row-gap:12px; column-gap:32px; }
        .footer-column-title { color:rgba(255,255,255,.32); font:500 13px Georgia,serif; margin:0 0 20px; }
        .footer-column-links { display:flex; flex-direction:column; align-items:flex-start; gap:12px; }
        .footer-column-links a { color:rgba(255,255,255,.68); font-size:14px; font-weight:300; line-height:1.4; text-decoration:none; transition:color .2s; }
        .footer-column-links span { color:rgba(255,255,255,.68); font-size:14px; font-weight:300; line-height:1.5; overflow-wrap:anywhere; }
        .footer-contact .footer-column-links { gap:18px; }
        .footer-contact-item { display:flex; flex-direction:column; align-items:flex-start; gap:4px; }
        .footer-contact-label { color:rgba(255,255,255,.34) !important; font-size:10px !important; font-weight:500 !important; letter-spacing:.12em; text-transform:uppercase; }
        .footer-contact-value { color:rgba(255,255,255,.72) !important; transition:color .2s; }
        .footer-presence .footer-column-links a { display:flex; align-items:center; gap:10px; }
        .footer-column-links a:hover { color:#fff; }
        .footer-bottom { display:flex; justify-content:space-between; gap:12px; padding:24px 5vw 18px; color:rgba(255,255,255,.3); font-size:11px; letter-spacing:.04em; border-top:1px solid rgba(255,255,255,.08); }
        .footer-bottom p { margin:0; }
        .footer-grow-wrap { overflow:hidden; width:100%; }
        .footer-grow { margin:0; padding:0 0 .04em; color:rgba(255,255,255,.045); font-size:clamp(8rem,27vw,30rem); font-weight:700; letter-spacing:-.095em; line-height:.72; text-align:center; white-space:nowrap; }
        @media(max-width:900px) {
          .footer-grid { grid-template-columns:repeat(2,minmax(0,1fr)); row-gap:38px; }
          .footer-explore { grid-column:span 2; }
        }
        @media(max-width:600px) {
          .footer-connect { margin-bottom:54px; }
          .footer-grid { grid-template-columns:1fr; gap:32px; padding-bottom:38px; }
          .footer-explore { grid-column:auto; }
          .footer-explore-links { column-gap:20px; }
          .footer-column-title { margin-bottom:14px; }
          .footer-column-links { gap:10px; }
          .footer-column-links a { font-size:13px; overflow-wrap:anywhere; }
          .footer-bottom { flex-direction:column; padding-top:20px; }
          .footer-grow { font-size:30vw; }
        }
      `}</style>
    </footer>
  );
}
