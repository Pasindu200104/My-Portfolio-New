const skills = [
  { name: "HTML", icon: "🌐", level: 95 },
  { name: "CSS", icon: "🎨", level: 90 },
  { name: "JavaScript", icon: "⚡", level: 88 },
  { name: "React", icon: "⚛️", level: 85 },
  { name: "PHP", icon: "🐘", level: 75 },
  { name: "React Native", icon: "📱", level: 78 },
  { name: "Bootstrap", icon: "🅱️", level: 85 },
  { name: "Tailwind", icon: "💨", level: 90 },
  { name: "MySQL", icon: "🗄️", level: 80 },
  { name: "MongoDB", icon: "🍃", level: 72 },
  { name: "Node.js", icon: "🟩", level: 75 },
  { name: "GitHub", icon: "🐙", level: 88 },
  { name: "Figma", icon: "✏️", level: 82 },
  { name: "Photoshop", icon: "🖼️", level: 70 },
];

export default function Skills() {
  return (
    <section id="skills" className="relative bg-[#050508] py-28 px-6 overflow-hidden">
      {/* Background text */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        style={{ fontFamily: "'Orbitron', monospace" }}
      >
        <span className="text-[12rem] font-black text-white/[0.02] tracking-widest">SKILLS</span>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section header */}
        <div className="flex flex-col items-center mb-16">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-px bg-red-600" />
            <span className="text-red-500 text-xs tracking-[0.3em] uppercase font-semibold">What I Know</span>
            <div className="w-12 h-px bg-red-600" />
          </div>
          <h2
            className="text-4xl md:text-5xl font-black text-white text-center"
            style={{ fontFamily: "'Orbitron', monospace" }}
          >
            My <span className="text-red-500">Skills</span>
          </h2>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="group relative bg-gray-900/60 border border-gray-800 hover:border-red-600/60 p-5 flex flex-col items-center gap-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-red-900/20 cursor-default"
            >
              {/* Corner accent */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-red-600/0 group-hover:border-red-600/80 transition-all duration-300" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-red-600/0 group-hover:border-red-600/80 transition-all duration-300" />

              <span className="text-3xl">{skill.icon}</span>
              <span className="text-gray-300 group-hover:text-white text-xs font-bold tracking-widest uppercase transition-colors duration-300">
                {skill.name}
              </span>

              {/* Progress bar */}
              <div className="w-full h-0.5 bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-red-700 to-red-500 rounded-full transition-all duration-700 group-hover:from-red-500 group-hover:to-red-400"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
              <span className="text-red-500 text-xs font-bold">{skill.level}%</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
