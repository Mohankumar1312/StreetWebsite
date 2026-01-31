import { ShoppingBag, User, Search, Menu } from 'lucide-react';
import { useState } from 'react';

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-neutral-950/80 backdrop-blur-lg border-b border-neutral-800/50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-purple-600 rounded-lg flex items-center justify-center font-black text-white text-xl group-hover:scale-110 transition-transform">
              SV
            </div>
            <span className="text-2xl font-black text-white tracking-tight">
              Street<span className="text-orange-400">Vibe</span>
            </span>
          </a>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#shop" className="text-neutral-300 hover:text-white font-semibold transition-colors">
              Shop
            </a>
            <a href="#collections" className="text-neutral-300 hover:text-white font-semibold transition-colors">
              Collections
            </a>
            <a href="#custom" className="text-neutral-300 hover:text-white font-semibold transition-colors">
              Custom Print
            </a>
            <a href="#about" className="text-neutral-300 hover:text-white font-semibold transition-colors">
              About
            </a>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button className="p-2 text-neutral-400 hover:text-white transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 text-neutral-400 hover:text-white transition-colors">
              <User className="w-5 h-5" />
            </button>
            <button className="relative p-2 text-neutral-400 hover:text-white transition-colors">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 rounded-full text-xs font-bold text-white flex items-center justify-center">
                0
              </span>
            </button>
            <button
              className="md:hidden p-2 text-neutral-400 hover:text-white transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-neutral-800">
            <div className="flex flex-col gap-4">
              <a href="#shop" className="text-neutral-300 hover:text-white font-semibold transition-colors">
                Shop
              </a>
              <a href="#collections" className="text-neutral-300 hover:text-white font-semibold transition-colors">
                Collections
              </a>
              <a href="#custom" className="text-neutral-300 hover:text-white font-semibold transition-colors">
                Custom Print
              </a>
              <a href="#about" className="text-neutral-300 hover:text-white font-semibold transition-colors">
                About
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
