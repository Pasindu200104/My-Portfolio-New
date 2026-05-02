import githubIcon from "../assets/icons8-github-100(3).png";
import linkedinIcon from "../assets/icons8-linkedin-100(1).png";
import facebookIcon from "../assets/icons8-facebook-100(2).png";
import instagramIcon from "../assets/icons8-instagram-100(2).png";

export default function Footer() {
  const socialLinks = [
    { name: "GitHub", icon: githubIcon, url: "https://github.com" },
    { name: "LinkedIn", icon: linkedinIcon, url: "https://linkedin.com" },
    { name: "Facebook", icon: facebookIcon, url: "https://facebook.com" },
    { name: "Instagram", icon: instagramIcon, url: "https://instagram.com" },
  ];

  return (
    <footer className="bg-black border-t border-gray-800/60 py-8 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-black text-white text-sm tracking-widest uppercase font-mono">
          PD<span className="text-red-600">.</span>
          <span className="text-gray-600 font-normal ml-2">Pasindu Dilshan</span>
        </div>
        <p className="text-gray-600 text-xs tracking-widest">
          © {new Date().getFullYear()} — Designed & Built by{" "}
          <span className="text-red-500">Pasindu Dilshan</span>
        </p>
        <div className="flex gap-4">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity duration-300"
              title={link.name}
            >
              <img src={link.icon} alt={link.name} className="w-6 h-6" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
