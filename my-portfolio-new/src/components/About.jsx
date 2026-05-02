export default function About() {
  const pasinduImage2 = new URL("../assets/Pasindu 2.png", import.meta.url).href;

  return (
    <section id="about" className="relative bg-[#07070d] py-28 px-6 overflow-hidden">
      {/* Accent line */}
      <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-red-600/40 to-transparent" />

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Avatar card */}
        <div className="relative flex justify-center">
          {/* Card */}
          <div className="relative w-64 h-72 border border-red-700/40 bg-gradient-to-br from-gray-900 to-black shadow-2xl shadow-red-900/20">
            {/* Top corners */}
            <div className="absolute -top-px -left-px w-6 h-6 border-t-2 border-l-2 border-red-500" />
            <div className="absolute -top-px -right-px w-6 h-6 border-t-2 border-r-2 border-red-500" />
            <div className="absolute -bottom-px -left-px w-6 h-6 border-b-2 border-l-2 border-red-500" />
            <div className="absolute -bottom-px -right-px w-6 h-6 border-b-2 border-r-2 border-red-500" />

            {/* Avatar placeholder */}
            <div className="w-full h-full flex items-center justify-center">
              <img src={pasinduImage2} alt="Pasindu Dilshan" className="w-full h-full object-cover" />
            </div>

            {/* Badge */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-red-600 px-4 py-1 text-white text-xs font-bold tracking-widest uppercase whitespace-nowrap">
              Full Stack Dev
            </div>
          </div>

          {/* Floating stats */}
          <div className="absolute -right-4 top-8 bg-black border border-red-700/40 px-4 py-2 text-center shadow-xl">
            <div className="text-2xl font-black text-red-500">1+</div>
            <div className="text-gray-500 text-xs tracking-widest">Years Exp</div>
          </div>
          <div className="absolute -left-4 bottom-12 bg-black border border-red-700/40 px-4 py-2 text-center shadow-xl">
            <div className="text-2xl font-black text-red-500">10+</div>
            <div className="text-gray-500 text-xs tracking-widest">Projects</div>
          </div>
        </div>

        {/* Text content */}
        <div>
          {/* Section label */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-red-600" />
            <span className="text-red-500 text-xs tracking-[0.3em] uppercase font-semibold">About Me</span>
          </div>

          <h2
            className="text-4xl md:text-5xl font-black text-white mb-2"
            style={{ fontFamily: "'Orbitron', monospace" }}
          >
            Hello!
          </h2>
          <h3 className="text-xl text-red-500 font-bold mb-5 tracking-wide">
            I'm Pasindu Dilshan
          </h3>

          <p className="text-gray-400 text-sm leading-7 mb-4">
            A <span className="text-red-400 font-semibold">Software Engineering</span> graduate and frontend-focused
            developer who designs modern, high-converting digital products for businesses and startups. I combine clean
            <span className="text-red-400 font-semibold"> UI/UX principles</span> with efficient, scalable code to
            build websites that not only look great but perform smoothly across all devices.
          </p>

          <p className="text-gray-500 text-sm leading-7 mb-8">
            My approach is simple — clarity, usability, and real business impact. I'm always{" "}
            <span className="text-red-400 font-semibold">learning</span>, always{" "}
            <span className="text-red-400 font-semibold">growing</span>, and always focused on creating work that makes
            a difference.
          </p>

          {/* Info grid */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            {[
              { label: "Name", value: "Pasindu Dilshan" },
              { label: "Degree", value: "BSc (Hons) SE" },
              { label: "Location", value: "Sri Lanka" },
              { label: "Available", value: "For Work" },
            ].map((item) => (
              <div key={item.label} className="flex gap-2 text-sm">
                <span className="text-red-500 font-bold min-w-fit">{item.label}:</span>
                <span className="text-gray-400">{item.value}</span>
              </div>
            ))}
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-lg shadow-red-900/30 hover:-translate-y-0.5"
          >
            Hire Me →
          </a>
        </div>
      </div>
    </section>
  );
}
