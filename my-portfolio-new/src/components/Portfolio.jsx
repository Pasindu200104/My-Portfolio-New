const projects = [
  {
    title: "EzyShop — POS System",
    desc: "Designed website UI/UX and assisted with front-end development of a POS system.",
    tech: ["Figma", "UI/UX Design"],
    color: "from-red-900/30 to-gray-900",
    emoji: "🎨",
  },
  {
    title: "E-Shop Web Application",
    desc: "E-commerce website with product searching, listing, selling, updating, carting and PayHere sandbox payment integration.",
    tech: ["HTML", "CSS", "Bootstrap", "JavaScript", "PHP", "MySQL", "PayHere"],
    color: "from-gray-900 to-red-900/20",
    emoji: "🛒",
  },
  {
    title: "Link Mate Chat Application",
    desc: "Real-time chat application with people search and messaging, featuring image sharing functions.",
    tech: ["React Native", "Java"],
    color: "from-red-900/20 to-gray-900",
    emoji: "💬",
  },
  {
    title: "Event Invitation Management",
    desc: "Web-based invitation system to manage ticket categories with different pricing.",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "Bootstrap", "PHPMailer"],
    color: "from-gray-900 to-red-900/30",
    emoji: "📋",
  },
  {
    title: "GlobeMed Hospital Management",
    desc: "Hospital Management System for appointments, staff, patients, doctors & pharmacy management.",
    tech: ["Java", "MySQL", "Design Patterns"],
    color: "from-red-900/25 to-gray-900",
    emoji: "🏥",
  },
  {
    title: "MiniPC Web",
    desc: "Website for a computer shop to sell computers and computer parts.",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "Bootstrap"],
    color: "from-gray-900 to-red-900/25",
    emoji: "💻",
  },
  {
    title: "Smart Home — IoT Project",
    desc: "IoT prototype home system with door control, light automation, motion detection and mobile control.",
    tech: ["Arduino", "Java", "React Native"],
    color: "from-red-900/20 to-gray-900",
    emoji: "🏠",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative bg-[#07070d] py-28 px-6 overflow-hidden">
      {/* Side accent */}
      <div className="absolute right-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-red-600/30 to-transparent" />

      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="flex flex-col items-center mb-16">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-px bg-red-600" />
            <span className="text-red-500 text-xs tracking-[0.3em] uppercase font-semibold">My Work</span>
            <div className="w-12 h-px bg-red-600" />
          </div>
          <h2
            className="text-5xl md:text-7xl font-black text-white/10 tracking-widest text-center select-none pointer-events-none"
            style={{ fontFamily: "'Orbitron', monospace" }}
          >
            PORTFOLIO
          </h2>
          <h3
            className="-mt-8 md:-mt-12 text-3xl md:text-4xl font-black text-white text-center relative z-10"
            style={{ fontFamily: "'Orbitron', monospace" }}
          >
            Featured <span className="text-red-500">Projects</span>
          </h3>
        </div>

        {/* Projects grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className={`group relative border border-gray-800 hover:border-red-600/50 bg-gradient-to-br ${project.color} p-6 flex flex-col gap-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-red-900/20 cursor-pointer`}
            >
              {/* Corner brackets */}
              <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-red-600/0 group-hover:border-red-600 transition-all duration-300" />
              <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-red-600/0 group-hover:border-red-600 transition-all duration-300" />

              {/* Project emoji/icon */}
              <div className="text-4xl">{project.emoji}</div>

              <div>
                <h4 className="text-white font-bold text-lg mb-2 group-hover:text-red-400 transition-colors duration-300">
                  {project.title}
                </h4>
                <p className="text-gray-500 text-sm leading-6">{project.desc}</p>
              </div>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2 py-0.5 border border-red-700/40 text-red-400 tracking-wider uppercase"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Hover CTA */}
              <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button className="text-xs text-gray-400 hover:text-white underline tracking-wider uppercase transition-colors">
                  Live Demo →
                </button>
                <button className="text-xs text-gray-400 hover:text-white underline tracking-wider uppercase transition-colors">
                  GitHub →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
