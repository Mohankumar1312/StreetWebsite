import { trendingProducts } from '@/data/products';
import { ShoppingCart, Star } from 'lucide-react';

export default function TrendingProducts() {
  return (
    <section className="py-24 px-6 bg-neutral-950">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-1 bg-gradient-to-r from-orange-500 to-transparent" />
              <span className="text-sm font-bold text-orange-400 uppercase tracking-widest">
                What's Hot
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white">
              Trending Now
            </h2>
          </div>
          <a
            href="#shop"
            className="hidden md:block px-6 py-3 border-2 border-neutral-700 rounded-full font-bold text-white hover:border-orange-500 hover:text-orange-400 transition-all"
          >
            View All →
          </a>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingProducts.map((product, index) => (
            <article
              key={product.id}
              className="group relative bg-neutral-900/50 rounded-2xl overflow-hidden border border-neutral-800/50 hover:border-orange-500/50 transition-all duration-500 hover:scale-[1.02]"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Badge */}
              {product.badge && (
                <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-xs font-bold bg-neutral-950/90 backdrop-blur-sm border border-neutral-700/50">
                  <span className={`${
                    product.badge === 'Trending' ? 'text-orange-400' :
                    product.badge === 'New' ? 'text-green-400' :
                    'text-purple-400'
                  }`}>
                    {product.badge}
                  </span>
                </div>
              )}

              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden bg-neutral-800">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-60" />
                
                {/* Quick add button */}
                <button className="absolute bottom-4 left-1/2 -translate-x-1/2 px-6 py-3 bg-white text-neutral-950 rounded-full font-bold opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-2 shadow-lg">
                  <ShoppingCart className="w-4 h-4" />
                  Quick Add
                </button>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="mb-2">
                  <span className="text-xs text-neutral-500 font-semibold uppercase tracking-wide">
                    {product.category}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-orange-400 transition-colors">
                  {product.name}
                </h3>
                <p className="text-sm text-neutral-400 mb-4">
                  {product.description}
                </p>

                {/* Colors */}
                <div className="flex gap-2 mb-4">
                  {product.colors.slice(0, 3).map((color, i) => (
                    <div
                      key={i}
                      className={`w-6 h-6 rounded-full border-2 border-neutral-700 ${
                        color === 'Black' ? 'bg-black' :
                        color === 'White' ? 'bg-white' :
                        color === 'Navy' ? 'bg-blue-900' :
                        color === 'Charcoal' ? 'bg-gray-700' :
                        color === 'Sand' ? 'bg-amber-200' :
                        color === 'Electric Blue' ? 'bg-blue-500' :
                        color === 'Gray' ? 'bg-gray-500' :
                        color === 'Olive' ? 'bg-green-800' :
                        'bg-neutral-500'
                      }`}
                    />
                  ))}
                  {product.colors.length > 3 && (
                    <div className="w-6 h-6 rounded-full border-2 border-neutral-700 flex items-center justify-center text-xs text-neutral-500">
                      +{product.colors.length - 3}
                    </div>
                  )}
                </div>

                {/* Price and rating */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-black text-white">
                      ₹{product.price}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-neutral-500">
                      <Star className="w-3 h-3 fill-orange-400 text-orange-400" />
                      <span>4.8 (120)</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile view all button */}
        <div className="mt-8 text-center md:hidden">
          <a
            href="#shop"
            className="inline-block px-6 py-3 border-2 border-neutral-700 rounded-full font-bold text-white hover:border-orange-500 hover:text-orange-400 transition-all"
          >
            View All Products →
          </a>
        </div>
      </div>
    </section>
  );
}
