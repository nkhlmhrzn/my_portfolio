// Contact.jsx - PERFECTLY ADJUSTED (No navbar interference)
import React, { useEffect, useState } from 'react';

const Contact = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <section className="relative min-h-screen pt-24 pb-12 flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-black via-zinc-950 to-black text-white overflow-hidden">
      
      {/* SAME BACKGROUND */}
      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(6,214,160,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(6,214,160,0.06)_1px,transparent_1px)] [background-size:60px_60px]" />
      <div className="absolute top-[-200px] right-[-150px] h-[500px] w-[500px] rounded-full bg-emerald-400/3 blur-3xl animate-pulse" />
      <div className="absolute bottom-[-200px] left-[-150px] h-[400px] w-[400px] rounded-full bg-cyan-400/3 blur-3xl animate-pulse [animation-delay:1s]" />

      <div className="relative z-10 w-full max-w-md mx-auto text-center space-y-6">
        
        {/* Perfect Hero */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-5 py-2 mx-auto text-sm font-medium">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
            Get In Touch
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black bg-gradient-to-r from-white via-zinc-100 to-emerald-300 bg-clip-text text-transparent drop-shadow-2xl leading-tight">
            Let's Talk
          </h1>
        </div>

        {/* Perfect Form */}
        <div className="bg-zinc-900/95 backdrop-blur-xl rounded-2xl p-6 sm:p-8 border border-zinc-800/50 shadow-2xl">
          <form className="space-y-3 sm:space-y-4">
            <input 
              type="text" 
              placeholder="Your Name"
              className="w-full px-4 sm:px-5 py-3 bg-zinc-950/90 border border-zinc-700 hover:border-emerald-500/70 focus:border-emerald-500 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 transition-all duration-300 text-sm sm:text-base backdrop-blur-sm shadow-md"
            />
            <input 
              type="email" 
              placeholder="your@email.com"
              className="w-full px-4 sm:px-5 py-3 bg-zinc-950/90 border border-zinc-700 hover:border-emerald-500/70 focus:border-emerald-500 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 transition-all duration-300 text-sm sm:text-base backdrop-blur-sm shadow-md"
            />
            <textarea 
              rows="3"
              placeholder="Your Message"
              className="w-full px-4 sm:px-5 py-3 bg-zinc-950/90 border border-zinc-700 hover:border-emerald-500/70 focus:border-emerald-500 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 resize-none transition-all duration-300 text-sm sm:text-base backdrop-blur-sm shadow-md"
            />
            <button className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-black font-bold py-3.5 sm:py-4 px-6 sm:px-8 rounded-xl shadow-xl hover:shadow-emerald/40 hover:scale-[1.02] transition-all duration-300 border border-emerald-400/30 text-sm sm:text-base">
              Send Message →
            </button>
          </form>
        </div>

        {/* Perfect Links */}
        <div className="pt-4 sm:pt-6 border-t border-zinc-800/50 text-zinc-500 space-y-1.5">
          <p className="text-xs sm:text-sm">Or reach me directly:</p>
          <div className="flex flex-col gap-1.5 sm:gap-2">
            <a href="mailto:your@email.com" className="group hover:text-emerald-400 transition-all flex items-center justify-center gap-2 py-1.5 sm:py-2 text-sm sm:text-base font-medium">
              📧 your@email.com <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a href="https://linkedin.com" className="group hover:text-emerald-400 transition-all flex items-center justify-center gap-2 py-1.5 sm:py-2 text-sm sm:text-base font-medium">
              💼 LinkedIn <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;