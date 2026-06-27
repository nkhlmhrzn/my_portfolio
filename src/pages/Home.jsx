import { useEffect, useState } from 'react';

function Home({ setActive }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-black via-zinc-900 to-black px-6 pt-32 pb-20 text-white">
      
      {/* Animated Grid Background */}
      <div 
        className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(6,214,160,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(6,214,160,0.08)_1px,transparent_1px)] [background-size:48px_48px]"
        style={{
          backgroundPosition: '0 0, 0 0',
          animation: 'gridMove 20s linear infinite'
        }}
      />

      {/* Enhanced Glow Effects */}
      <div className="absolute top-[-250px] right-[-200px] h-[600px] w-[600px] rounded-full bg-emerald-400/5 blur-3xl animate-pulse" />
      <div className="absolute bottom-[-250px] left-[-200px] h-[500px] w-[500px] rounded-full bg-cyan-400/5 blur-3xl animate-pulse [animation-delay:1s]" />
      
      {/* Floating Particles */}
      <div className="absolute inset-0">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute h-1 w-1 rounded-full bg-emerald-400/50 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${5 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-20 lg:grid-cols-2">
        
        {/* LEFT CONTENT */}
        <div className="space-y-8">
          {/* Enhanced Heading */}
          <div className="space-y-4">
            <h1 className="bg-gradient-to-r from-white via-zinc-100 to-zinc-300 bg-clip-text text-5xl font-black leading-[0.9] tracking-[-0.02em] text-transparent sm:text-6xl lg:text-7xl xl:text-8xl">
              Crafting
            </h1>
            <h1 className="bg-gradient-to-r from-emerald-400 via-emerald-300 to-cyan-400 bg-clip-text text-5xl font-black leading-[0.9] tracking-[-0.02em] text-transparent drop-shadow-2xl animate-glow sm:text-6xl lg:text-7xl xl:text-8xl">
              Modern Digital
            </h1>
            <h1 className="bg-gradient-to-r from-white via-zinc-100 to-zinc-300 bg-clip-text text-5xl font-black leading-[0.9] tracking-[-0.02em] text-transparent sm:text-6xl lg:text-7xl xl:text-8xl">
              Experiences
            </h1>
          </div>

          {/* Description */}
          <p className="max-w-lg text-xl leading-8 text-zinc-300/90 backdrop-blur-sm">
            Passionate frontend developer focused on building responsive, 
            interactive, and visually stunning web applications using React, 
            Tailwind CSS, and modern UI technologies.
          </p>
        </div>

        {/* RIGHT SIDE - Simplified Card */}
        <div className="relative">
          <div className="group relative rounded-3xl border border-emerald-400/20 bg-gradient-to-b from-zinc-900/60 to-black/70 p-10 shadow-2xl backdrop-blur-3xl hover:shadow-emerald/30 transition-all duration-500 hover:-translate-y-2">
            
            {/* Decorative top border */}
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-400" />
            
            {/* Browser Bar */}
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-4 w-12 items-center gap-2 rounded-full bg-zinc-800 p-1">
                <div className="h-2.5 w-2.5 rounded-full bg-red-500 ring-1 ring-red-500/50" />
                <div className="h-2.5 w-2.5 rounded-full bg-yellow-500 ring-1 ring-yellow-500/50" />
                <div className="h-2.5 w-2.5 rounded-full bg-green-500 ring-1 ring-green-500/50" />
              </div>
              <div className="h-1 w-20 rounded-full bg-emerald-400/30" />
            </div>

            {/* Code Block */}
            <pre className="font-mono text-sm text-zinc-200 leading-relaxed">
              <code>{`const developer = {
  name: "Nikhil Maharjan",
  stack: ["React", "Tailwind"],
  passion: "Building modern UI",
  status: "Open to work"
};`}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;