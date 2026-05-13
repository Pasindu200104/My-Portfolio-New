import { useEffect, useState } from "react";
import githubIcon from "../assets/icons8-github-100(3).png";
import linkedinIcon from "../assets/icons8-linkedin-100(1).png";
import facebookIcon from "../assets/icons8-facebook-100(2).png";
import instagramIcon from "../assets/icons8-instagram-100(2).png";
import pasinduImage from "../assets/Pasindu.png";
import cvPdf from "../assets/My CV ORG.pdf";

export default function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#050508]"
    >
      {/* Animated grid background */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(220,30,30,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(220,30,30,0.4) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Red glow orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-red-700/10 blur-3xl pointer-events-none" />

      {/* Corner brackets */}
      <div className="absolute top-24 left-8 w-12 h-12 border-t-2 border-l-2 border-red-600/60" />
      <div className="absolute top-24 right-8 w-12 h-12 border-t-2 border-r-2 border-red-600/60" />
      <div className="absolute bottom-8 left-8 w-12 h-12 border-b-2 border-l-2 border-red-600/60" />
      <div className="absolute bottom-8 right-8 w-12 h-12 border-b-2 border-r-2 border-red-600/60" />

      {/* Social icons - left */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 flex flex-col gap-5">
        {[
          { name: "GitHub", icon: githubIcon, href: "https://github.com" },
          { name: "LinkedIn", icon: linkedinIcon, href: "https://linkedin.com" },
        ].map((s) => (
          <a
            key={s.name}
            href={s.href}
            target="_blank"
            rel="noreferrer"
            className="w-9 h-9 flex items-center justify-center hover:opacity-80 transition-opacity duration-300"
            title={s.name}
          >
            <img src={s.icon} alt={s.name} className="w-full h-full" />
          </a>
        ))}
        <div className="w-px h-20 bg-gradient-to-b from-red-600/60 to-transparent mx-auto mt-2" />
      </div>

      {/* Social icons - right */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-5">
        {[
          { name: "Facebook", icon: facebookIcon, href: "https://facebook.com" },
          { name: "Instagram", icon: instagramIcon, href: "https://instagram.com" },
        ].map((s) => (
          <a
            key={s.name}
            href={s.href}
            target="_blank"
            rel="noreferrer"
            className="w-9 h-9 flex items-center justify-center hover:opacity-80 transition-opacity duration-300"
            title={s.name}
          >
            <img src={s.icon} alt={s.name} className="w-full h-full" />
          </a>
        ))}
        <div className="w-px h-20 bg-gradient-to-b from-red-600/60 to-transparent mx-auto mt-2" />
      </div>

      {/* Main content */}
      <div
        className={`relative z-10 flex flex-col items-center text-center px-4 transition-all duration-1000 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Big title */}
        <div className="relative mb-2">
          <h1
            className="text-6xl md:text-8xl font-black tracking-widest text-white uppercase"
            style={{
              fontFamily: "'Orbitron', monospace",
              textShadow: "0 0 40px rgba(220,30,30,0.4), 0 0 80px rgba(220,30,30,0.15)",
              WebkitTextStroke: "1px rgba(220,30,30,0.3)",
            }}
          >
            SOFTWARE
          </h1>
          <div className="flex items-center justify-center gap-3 mt-1">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-red-600" />
            <span
              className="text-red-500 text-xs tracking-[0.4em] uppercase font-semibold"
              style={{ fontFamily: "'Rajdhani', sans-serif" }}
            >
              Developer
            </span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-red-600" />
          </div>
        </div>

        {/* Avatar */}
        <div className="relative my-6">
          <div className="w-36 h-36 md:w-44 md:h-44 rounded-full border-2 border-red-600/60 overflow-hidden relative shadow-2xl shadow-red-900/40">
            <img src={pasinduImage} alt="Pasindu Dilshan" className="w-full h-full object-cover" />
          </div>
          {/* Spinning ring */}
          <div
            className="absolute -inset-2 rounded-full border border-dashed border-red-600/30 animate-spin"
            style={{ animationDuration: "12s" }}
          />
          {/* Glow */}
          <div className="absolute inset-0 rounded-full bg-red-600/10 blur-xl" />
        </div>

        {/* Name & subtitle */}
        <p
          className="text-gray-400 text-sm tracking-widest uppercase mb-1"
          style={{ fontFamily: "'Rajdhani', sans-serif" }}
        >
          Hi, I'm
        </p>
        <h2
          className="text-3xl md:text-4xl font-black text-white tracking-wide mb-1"
          style={{ fontFamily: "'Orbitron', monospace" }}
        >
          Pasindu <span className="text-red-500">Dilshan</span>
        </h2>
        <p className="text-gray-500 text-sm tracking-widest mb-8">
          A Passionate Software Engineering Graduate
        </p>

        {/* CTA Buttons */}
        <div className="flex gap-4 flex-wrap justify-center">
          <a
            href={cvPdf}
            download="Pasindu_Dilshan_CV.pdf"
            className="flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white text-sm font-bold tracking-widest uppercase transition-all duration-300 shadow-lg shadow-red-900/40 hover:shadow-red-900/60 hover:-translate-y-0.5"
          >
            <span>↓</span> Download CV
          </a>
          <a
            href="#contact"
            className="flex items-center gap-2 px-6 py-3 border border-gray-600 hover:border-red-600 text-gray-300 hover:text-white text-sm font-bold tracking-widest uppercase transition-all duration-300 hover:-translate-y-0.5"
          >
            <span>✉</span> Contact Me
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <div className="w-px h-10 bg-gradient-to-b from-red-600 to-transparent" />
        <span className="text-red-600/60 text-xs tracking-widest">SCROLL</span>
      </div>
    </section>
  );
}
