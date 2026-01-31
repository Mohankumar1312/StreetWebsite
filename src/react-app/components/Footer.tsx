import { Instagram, Twitter, Youtube, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-neutral-950 border-t border-neutral-800/50 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-purple-600 rounded-lg flex items-center justify-center font-black text-white text-xl">
                SV
              </div>
              <span className="text-2xl font-black text-white tracking-tight">
                Street<span className="text-orange-400">Vibe</span>
              </span>
            </div>
            <p className="text-neutral-400 mb-6 max-w-md">
              Express yourself with bold, street-style tees. Quality prints, sustainable materials, and designs that speak your language.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-neutral-400 hover:bg-gradient-to-br hover:from-orange-500 hover:to-purple-600 hover:text-white transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-neutral-400 hover:bg-gradient-to-br hover:from-orange-500 hover:to-purple-600 hover:text-white transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-neutral-400 hover:bg-gradient-to-br hover:from-orange-500 hover:to-purple-600 hover:text-white transition-all">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-3">
              <a href="#shop" className="text-neutral-400 hover:text-orange-400 transition-colors">Shop All</a>
              <a href="#collections" className="text-neutral-400 hover:text-orange-400 transition-colors">Collections</a>
              <a href="#custom" className="text-neutral-400 hover:text-orange-400 transition-colors">Custom Print</a>
              <a href="#about" className="text-neutral-400 hover:text-orange-400 transition-colors">About Us</a>
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-bold mb-4">Support</h4>
            <div className="flex flex-col gap-3">
              <a href="#contact" className="text-neutral-400 hover:text-orange-400 transition-colors">Contact Us</a>
              <a href="#shipping" className="text-neutral-400 hover:text-orange-400 transition-colors">Shipping Info</a>
              <a href="#returns" className="text-neutral-400 hover:text-orange-400 transition-colors">Returns</a>
              <a href="#size-guide" className="text-neutral-400 hover:text-orange-400 transition-colors">Size Guide</a>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-neutral-800 pt-8 mb-8">
          <div className="max-w-md">
            <h4 className="text-white font-bold mb-2">Stay in the Loop</h4>
            <p className="text-neutral-400 text-sm mb-4">Get notified about new drops, exclusive deals, and street culture updates.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-neutral-900 border border-neutral-800 rounded-lg text-white placeholder:text-neutral-500 focus:outline-none focus:border-orange-500 transition-colors"
              />
              <button className="px-6 py-3 bg-gradient-to-r from-orange-600 to-orange-500 rounded-lg font-bold text-white hover:shadow-lg hover:shadow-orange-500/25 transition-all">
                <Mail className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-neutral-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-neutral-500 text-sm">
            © 2024 StreetVibe. All rights reserved.
          </div>
          <div className="flex gap-6 text-neutral-500 text-sm">
            <a href="#privacy" className="hover:text-orange-400 transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-orange-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
