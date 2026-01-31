import { collections } from '@/data/products';
import { ArrowRight } from 'lucide-react';

export default function FeaturedCollections() {
  return (
    <section className="py-24 px-6 bg-neutral-900">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="mb-12 text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-12 h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent" />
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-4">
            Shop by Collection
          </h2>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
            Curated drops for every vibe. Find your style tribe.
          </p>
        </div>

        {/* Collections grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {collections.map((collection, index) => (
            <a
              key={collection.id}
              href={`#collection/${collection.id}`}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-950 border border-neutral-800/50 hover:border-purple-500/50 transition-all duration-500 hover:scale-[1.02]"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Background image */}
              <div className="absolute inset-0">
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/70 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative h-full p-8 flex flex-col justify-end">
                <div className="mb-4">
                  <div className="inline-block px-3 py-1 rounded-full bg-neutral-800/80 backdrop-blur-sm border border-neutral-700/50 text-xs font-bold text-neutral-300 mb-3">
                    {collection.count} Items
                  </div>
                  <h3 className="text-3xl font-black text-white mb-2 group-hover:text-purple-400 transition-colors">
                    {collection.name}
                  </h3>
                  <p className="text-neutral-400 text-sm font-medium">
                    {collection.tagline}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-sm font-bold text-white group-hover:text-purple-400 transition-colors">
                  Explore Collection
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                </div>
              </div>

              {/* Shine effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </div>
            </a>
          ))}
        </div>

        {/* Limited drop banner */}
        <div className="mt-12 relative rounded-2xl overflow-hidden bg-gradient-to-r from-orange-600 to-purple-600 p-8 md:p-12">
          <div className="relative z-10 max-w-3xl">
            <div className="inline-block px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-sm font-bold text-white mb-4">
              💥 LIMITED EDITION
            </div>
            <h3 className="text-3xl md:text-5xl font-black text-white mb-4">
              Weekly Drops Every Friday
            </h3>
            <p className="text-white/90 text-lg mb-6">
              Exclusive designs. Limited quantities. Once they're gone, they're gone forever.
            </p>
            <button className="px-8 py-4 bg-white text-neutral-950 rounded-full font-bold hover:bg-neutral-100 transition-all hover:scale-105 shadow-lg">
              Get Notified
            </button>
          </div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-20 hidden lg:block">
            <div className="text-9xl font-black text-white">NEW</div>
          </div>
        </div>
      </div>
    </section>
  );
}
