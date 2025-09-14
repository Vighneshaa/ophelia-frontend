'use client';

import { FiMail, FiPhone, FiMapPin, FiFacebook, FiInstagram, FiTwitter } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-stone-400 mb-4 font-serif">
              Ophelia Candles
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Illuminating homes with premium handcrafted candles made from natural soy wax and 
              the finest fragrances. Transform your space into a sanctuary of warmth and tranquility.
            </p>
            
            {/* Social Media */}
            <div className="flex space-x-4">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-stone-400 transition-colors"
              >
                <FiFacebook size={24} />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-stone-400 transition-colors"
              >
                <FiInstagram size={24} />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-stone-400 transition-colors"
              >
                <FiTwitter size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-300 hover:text-stone-400 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#products" className="text-gray-300 hover:text-stone-400 transition-colors">
                  Products
                </a>
              </li>
              <li>
                <a href="#categories" className="text-gray-300 hover:text-stone-400 transition-colors">
                  Categories
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-300 hover:text-stone-400 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-stone-400 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2">
              <li>
                <a href="/shipping" className="text-gray-300 hover:text-stone-400 transition-colors">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="/returns" className="text-gray-300 hover:text-stone-400 transition-colors">
                  Returns & Exchanges
                </a>
              </li>
              <li>
                <a href="/faq" className="text-gray-300 hover:text-stone-400 transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="/care" className="text-gray-300 hover:text-stone-400 transition-colors">
                  Candle Care Guide
                </a>
              </li>
              <li>
                <a href="/wholesale" className="text-gray-300 hover:text-stone-400 transition-colors">
                  Wholesale
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <FiMail className="text-stone-400 flex-shrink-0" size={18} />
                <span className="text-gray-300">hello@opheliacandles.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <FiPhone className="text-stone-400 flex-shrink-0" size={18} />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-start space-x-3">
                <FiMapPin className="text-stone-400 flex-shrink-0 mt-1" size={18} />
                <span className="text-gray-300">
                  123 Candle Street<br />
                  Artisan District<br />
                  New York, NY 10001
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="max-w-md mx-auto text-center">
            <h4 className="text-lg font-semibold mb-4">Stay in the Loop</h4>
            <p className="text-gray-300 mb-4">
              Subscribe to our newsletter for exclusive offers and new product updates
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-stone-400 text-white placeholder-gray-400"
              />
              <button className="bg-stone-600 hover:bg-stone-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Ophelia Candles. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="/privacy" className="text-gray-400 hover:text-stone-400 text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="/terms" className="text-gray-400 hover:text-stone-400 text-sm transition-colors">
              Terms of Service
            </a>
            <a href="/cookies" className="text-gray-400 hover:text-stone-400 text-sm transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
