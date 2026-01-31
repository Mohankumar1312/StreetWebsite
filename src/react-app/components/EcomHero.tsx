import { useState, useEffect } from 'react';
import { ShoppingBag, Zap } from 'lucide-react';

const taglines = [
  'Wear Your Vibe',
  'Street. Style. Statement.',
  'Your Fit, Your Rules',
  'Born Bold, Stay Bold'
];

export default function EcomHero() {
  const [currentTagline, setCurrentTagline] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTagline((prev) => (prev + 1) % taglines.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-neutral-950">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558769132-cb1aea3c9763?w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/80 via-neutral-950/50 to-neutral-950" />
      </div>

      {/* Animated gradient orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 backdrop-blur-sm border border-orange-500/20 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <Zap className="w-4 h-4 text-orange-400 fill-orange-400" />
          <span className="text-sm text-orange-300 font-bold tracking-wide">NEW DROP EVERY FRIDAY</span>
        </div>

        {/* Main heading with animated tagline */}
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
          <div className="bg-gradient-to-r from-white via-orange-200 to-white bg-clip-text text-transparent leading-tight">
            {taglines[currentTagline]}
          </div>
        </h1>

        <p className="text-xl md:text-2xl text-neutral-400 mb-12 max-w-3xl mx-auto font-medium animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
          Bold graphics. Premium quality. Street culture.
          <br />
          <span className="text-orange-400">Express yourself, unapologetically.</span>
        </p>

        {/* CTAs */}
        <div className="flex gap-4 justify-center flex-wrap animate-in fade-in slide-in-from-bottom-10 duration-700 delay-300">
          <a
            href="#shop"
            className="group px-8 py-4 bg-gradient-to-r from-orange-600 to-orange-500 rounded-full font-bold text-white shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/40 transition-all duration-300 hover:scale-105 flex items-center gap-2"
          >
            <ShoppingBag className="w-5 h-5" />
            Shop Now
            <span className="inline-block group-hover:translate-x-1 transition-transform">→</span>
          </a>
          <a
            href="#custom"
            className="px-8 py-4 bg-neutral-900/80 backdrop-blur-sm border-2 border-neutral-700 rounded-full font-bold text-white hover:bg-neutral-800 hover:border-orange-500/50 transition-all duration-300"
          >
            Custom Print
          </a>
        </div>

        {/* Stats */}
        <div className="mt-20 flex gap-12 justify-center flex-wrap text-left animate-in fade-in duration-1000 delay-500">
          {[
            { value: '10K+', label: 'Happy Customers' },
            { value: '500+', label: 'Unique Designs' },
            { value: '4.9★', label: 'Average Rating' }
          ].map((stat, index) => (
            <div key={index} className="flex flex-col">
              <div className="text-3xl md:text-4xl font-black bg-gradient-to-r from-orange-400 to-orange-300 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-sm text-neutral-500 font-medium uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-neutral-600 rounded-full flex justify-center p-2">
          <div className="w-1.5 h-3 bg-orange-400 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
