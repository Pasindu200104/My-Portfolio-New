import { useState } from "react";
import githubIcon from "../assets/icons8-github-100(3).png";
import linkedinIcon from "../assets/icons8-linkedin-100(1).png";
import facebookIcon from "../assets/icons8-facebook-100(2).png";
import instagramIcon from "../assets/icons8-instagram-100(2).png";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // Replace with your form submission logic (EmailJS, Formspree, etc.)
    console.log("Form submitted:", form);
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="relative bg-[#050508] py-28 px-6 overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-red-700/5 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section header */}
        <div className="flex flex-col items-center mb-16">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-px bg-red-600" />
            <span className="text-red-500 text-xs tracking-[0.3em] uppercase font-semibold">Get In Touch</span>
            <div className="w-12 h-px bg-red-600" />
          </div>
          <h2
            className="text-4xl md:text-5xl font-black text-white text-center"
            style={{ fontFamily: "'Orbitron', monospace" }}
          >
            Contact <span className="text-red-500">Me</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left info */}
          <div className="flex flex-col gap-8">
            <p className="text-gray-400 text-sm leading-7">
              I'm currently open to new opportunities — whether it's a full-time role, freelance project, or just a
              chat about tech. Feel free to reach out!
            </p>

            {[
              { icon: "📧", label: "Email", value: "pasindu@example.com" },
              { icon: "📍", label: "Location", value: "Sri Lanka" },
              { icon: "💼", label: "Status", value: "Open to Work" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-4">
                <div className="w-12 h-12 border border-red-700/40 flex items-center justify-center text-xl flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <div className="text-gray-600 text-xs tracking-widest uppercase mb-0.5">{item.label}</div>
                  <div className="text-white text-sm font-semibold">{item.value}</div>
                </div>
              </div>
            ))}

            {/* Social links */}
            <div className="flex gap-3 mt-2">
              {[
                { name: "GitHub", icon: githubIcon, url: "https://github.com" },
                { name: "LinkedIn", icon: linkedinIcon, url: "https://linkedin.com" },
                { name: "Facebook", icon: facebookIcon, url: "https://facebook.com" },
                { name: "Instagram", icon: instagramIcon, url: "https://instagram.com" },
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-80 transition-opacity duration-300"
                  title={link.name}
                >
                  <img src={link.icon} alt={link.name} className="w-8 h-8" />
                </a>
              ))}
            </div>
          </div>

          {/* Contact form */}
          <div className="relative border border-gray-800 bg-gray-900/40 p-8">
            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-red-600" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-red-600" />

            <div className="flex flex-col gap-5">
              {[
                { name: "name", label: "Your Name", type: "text", placeholder: "Pasindu Dilshan" },
                { name: "email", label: "Email Address", type: "email", placeholder: "you@example.com" },
              ].map((field) => (
                <div key={field.name} className="flex flex-col gap-2">
                  <label className="text-gray-500 text-xs tracking-widest uppercase">{field.label}</label>
                  <input
                    type={field.type}
                    name={field.name}
                    value={form[field.name]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    className="bg-black/60 border border-gray-700 focus:border-red-600 outline-none text-white text-sm px-4 py-3 placeholder-gray-700 transition-colors duration-300"
                    required
                  />
                </div>
              ))}

              <div className="flex flex-col gap-2">
                <label className="text-gray-500 text-xs tracking-widest uppercase">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Hey, I'd like to work with you..."
                  rows={4}
                  className="bg-black/60 border border-gray-700 focus:border-red-600 outline-none text-white text-sm px-4 py-3 placeholder-gray-700 transition-colors duration-300 resize-none"
                  required
                />
              </div>

              <button
                onClick={handleSubmit}
                className={`mt-2 px-6 py-3 text-sm font-bold tracking-widest uppercase transition-all duration-300 ${
                  sent
                    ? "bg-green-700 text-white cursor-default"
                    : "bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-900/30 hover:-translate-y-0.5"
                }`}
              >
                {sent ? "✓ Message Sent!" : "Send Message →"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
