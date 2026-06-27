import { useEffect, useState } from 'react';

function About() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <section className="relative min-h-screen py-24 px-6 bg-gradient-to-br from-black via-zinc-950 to-black text-white overflow-hidden">
      
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(6,214,160,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(6,214,160,0.06)_1px,transparent_1px)] [background-size:60px_60px]" />
      <div className="absolute top-[-200px] right-[-150px] h-[500px] w-[500px] rounded-full bg-emerald-400/3 blur-3xl animate-pulse" />
      <div className="absolute bottom-[-200px] left-[-150px] h-[400px] w-[400px] rounded-full bg-cyan-400/3 blur-3xl animate-pulse [animation-delay:1s]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        
        {/* Hero Section */}
        <div className="text-center mb-24">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-6 py-3 mb-8 backdrop-blur-sm shadow-lg">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
            About Me
          </div>
          <h1 className="bg-gradient-to-r from-white via-zinc-100 to-emerald-200 bg-clip-text text-5xl font-black leading-tight tracking-[-0.02em] text-transparent sm:text-6xl lg:text-7xl mb-6">
            Yoo! I'm <span className="text-emerald-400 drop-shadow-lg animate-glow">Niks</span>
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-zinc-300/90 leading-8 backdrop-blur-sm">
            Passionate web developer crafting modern, responsive digital experiences with React, Tailwind CSS, and cutting-edge frontend technologies.
          </p>
        </div>

        {/* Profile & Stats */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          
          {/* Profile Image/Card */}
          <div className="relative group">
            <div className="relative w-full max-w-md mx-auto lg:mx-0">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl group-hover:shadow-emerald/30 transition-all duration-500 hover:-translate-y-2">
                <div className="w-full aspect-[4/5] bg-gradient-to-br from-zinc-900/70 via-black/50 to-zinc-900/70 backdrop-blur-xl border-4 border-emerald-400/20 p-8 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto mb-6 rounded-3xl bg-gradient-to-r from-emerald-400 to-cyan-400 shadow-2xl flex items-center justify-center">
                      <span className="text-3xl font-black text-black drop-shadow-lg">N</span>
                    </div>
                    <div className="space-y-2">
                      <h2 className="text-2xl font-black bg-gradient-to-r from-white to-zinc-200 bg-clip-text text-transparent">
                        Nikhil Maharjan
                      </h2>
                      <p className="text-emerald-400 font-semibold text-lg">Web Developer</p>
                    </div>
                  </div>
                </div>
                
                {/* Decorative browser bar */}
                <div className="absolute -top-4 left-8 right-8 h-3 bg-zinc-800 rounded-t-xl flex items-center gap-2 px-4">
                  <div className="w-2 h-2 bg-red-500 rounded-full" />
                  <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-6">
              {[
                { value: "3+", label: "Projects", icon: "💻" },
                { value: "1", label: "Years Exp", icon: "⚡" },
                { value: "4+", label: "Skills", icon: "⭐" },
                { value: "100%", label: "Satisfaction", icon: "✅" },
              ].map((stat) => (
                <div key={stat.label} className="group text-center p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800/50 hover:border-emerald-400/50 hover:bg-emerald-400/5 transition-all duration-300 backdrop-blur-sm shadow-lg hover:shadow-emerald/20">
                  <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                    {stat.icon}
                  </div>
                  <h3 className="text-2xl font-black text-white mb-1 group-hover:text-emerald-400 transition-colors">
                    {stat.value}
                  </h3>
                  <p className="text-zinc-400 text-sm uppercase tracking-wider font-medium">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-24">
          <h2 className="text-3xl font-black bg-gradient-to-r from-white to-emerald-400 bg-clip-text text-transparent mb-6">
            Ready to build something amazing?
          </h2>
          <p className="text-xl text-zinc-400 mb-8 max-w-2xl mx-auto">
            Let's create stunning digital experiences together.
          </p>
          <div className="inline-flex gap-4">
            <a 
              href="mailto:your@email.com"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-black font-bold rounded-2xl shadow-xl hover:shadow-emerald/40 transition-all duration-300 hover:scale-105 backdrop-blur-sm border border-emerald-400/30"
            >
              Get In Touch
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;