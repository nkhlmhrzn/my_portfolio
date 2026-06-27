// Education.jsx - UPDATED ORDER + COMPLETION DATES
import React, { useEffect, useState } from 'react';

const Education = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <section className="relative min-h-screen py-24 px-6 bg-gradient-to-br from-black via-zinc-950 to-black text-white overflow-hidden">
      
      {/* EXACT SAME BACKGROUND EFFECTS FROM ABOUT PAGE */}
      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(6,214,160,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(6,214,160,0.06)_1px,transparent_1px)] [background-size:60px_60px]" />
      <div className="absolute top-[-200px] right-[-150px] h-[500px] w-[500px] rounded-full bg-emerald-400/3 blur-3xl animate-pulse" />
      <div className="absolute bottom-[-200px] left-[-150px] h-[400px] w-[400px] rounded-full bg-cyan-400/3 blur-3xl animate-pulse [animation-delay:1s]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="max-w-2xl mx-auto bg-zinc-900/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-zinc-800/50 overflow-hidden">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-zinc-900 via-black to-zinc-950 text-white text-center py-12 px-6 border-b border-zinc-800/50">
            <h1 className="text-4xl md:text-5xl font-black mb-4 bg-gradient-to-r from-zinc-100 via-white to-emerald-300 bg-clip-text text-transparent drop-shadow-lg">
              🎓 My Education
            </h1>
            <p className="text-xl text-zinc-400 font-light backdrop-blur-sm">
              Building a strong foundation in Computer Science & IT
            </p>
          </div>

          {/* Education Section - HSE FIRST, BCA SECOND */}
          <div className="p-8 md:p-12 space-y-8">
            
            {/* HSE Degree - FIRST */}
            <div className="group bg-zinc-950/80 border border-zinc-800/60 hover:border-emerald-500/60 hover:bg-zinc-900/80 backdrop-blur-xl p-8 rounded-2xl hover:shadow-2xl hover:shadow-emerald/20 transition-all duration-400 hover:-translate-y-3 shadow-xl">
              <div className="text-4xl mb-6 group-hover:scale-110 transition-transform duration-300">📚</div>
              <h2 className="text-3xl font-black text-white mb-4 bg-gradient-to-r from-zinc-100 to-white bg-clip-text text-transparent">
                Higher Secondary Education - Computer Science
              </h2>
              <h3 className="text-xl font-semibold text-zinc-300 mb-4">
                Moliss (Moon Light Secondary School)
              </h3>
              <div className="text-emerald-400 font-bold text-lg mb-6 flex items-center gap-2">
                📍 Kumaripati, Lalitpur
              </div>
              <div className="space-y-2">
                <p className="text-zinc-400 text-lg">
                  <span className="text-white font-semibold">Duration:</span> 2019 - 2020
                </p>
                <p className="text-zinc-400 text-lg">
                  <span className="text-white font-semibold">Focus:</span> Computer Science
                </p>
              </div>
            </div>

            {/* BCA Degree - SECOND */}
            <div className="group bg-zinc-950/80 border border-zinc-800/60 hover:border-emerald-500/60 hover:bg-zinc-900/80 backdrop-blur-xl p-8 rounded-2xl hover:shadow-2xl hover:shadow-emerald/20 transition-all duration-400 hover:-translate-y-3 shadow-xl">
              <div className="text-4xl mb-6 group-hover:scale-110 transition-transform duration-300">🎓</div>
              <h2 className="text-3xl font-black text-white mb-4 bg-gradient-to-r from-zinc-100 to-white bg-clip-text text-transparent">
                Bachelor in Computer Application (BCA)
              </h2>
              <h3 className="text-xl font-semibold text-zinc-300 mb-4">
                Nagarjuna College of IT
              </h3>
              <div className="text-emerald-400 font-bold text-lg mb-6 flex items-center gap-2">
                📍 Sankhamul, Lalitpur
              </div>
              <div className="space-y-2">
                <p className="text-zinc-400 text-lg">
                  <span className="text-white font-semibold">Duration:</span> 2020 - 2025
                </p>
                <p className="text-zinc-400 text-lg">
                  <span className="text-white font-semibold">Degree:</span> Bachelor in Computer Application
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gradient-to-r from-zinc-900 via-black to-zinc-950 text-white text-center py-12 px-6 border-t border-zinc-800/50">
            <p className="text-xl text-zinc-400 font-light backdrop-blur-sm">
              Ready to apply my skills and contribute to innovative projects
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;