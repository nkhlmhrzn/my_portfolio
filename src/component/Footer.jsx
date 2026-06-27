import { useEffect, useState } from 'react';
import { FaGithub, FaLinkedin, FaFacebook, FaInstagram } from 'react-icons/fa';

function Footer() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <footer className="bg-zinc-950/90 backdrop-blur-sm pt-8 pb-6 border-t border-emerald-400/20">
      
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-2 gap-8 items-center">
          
          {/* Branding */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 p-2 shadow-md">
              <svg className="w-full h-full text-black" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z"/>
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-black bg-gradient-to-r from-white to-zinc-300 bg-clip-text text-transparent">
                Niks
              </h3>
              <p className="text-zinc-400 text-sm font-medium">Web Developer</p>
            </div>
            
            {/* Vertical line separator */}
            <div className="h-8 w-[1px] bg-gradient-to-b from-zinc-600/50 to-zinc-800/30" />
          </div>

          {/* Social Icons */}
          <div className="flex justify-end gap-2">
            {[
              { icon: FaGithub, href: "https://github.com/nkhlmhrzn" },
              { icon: FaLinkedin, href: "https://www.linkedin.com/in/nikhil-maharjan-6332492b4/" },
              { icon: FaFacebook, href: "https://www.facebook.com/nikhil.mhrzn" },
              { icon: FaInstagram, href: "https://www.instagram.com/nikhil_mhrzn/" },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <a
                  key={i}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3 rounded-xl bg-zinc-900/50 hover:bg-zinc-800/70 border border-zinc-800/50 hover:border-emerald-400/50 hover:bg-emerald-400/10 text-zinc-300 hover:text-emerald-400 transition-all duration-200 shadow-sm hover:shadow-md"
                  aria-label={item.icon.name}
                >
                  <Icon className="w-5 h-5 group-hover:scale-105 transition-transform duration-200" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 mt-6 border-t border-zinc-800/30 text-center">
          <p className="text-emerald-400 text-sm font-medium">
            © 2025 Niks. Built with React & Tailwind.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;