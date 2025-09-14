'use client';

import { FiArrowRight } from 'react-icons/fi';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-stone-50 via-neutral-50 to-white">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-stone-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-neutral-200 rounded-full opacity-30 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-stone-300 rounded-full opacity-25 animate-pulse delay-500"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Main heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            <span className="text-stone-700 font-serif">Illuminate</span> Your Space
            <br />
            <span className="text-gray-700">with Premium</span>
            <br />
            <span className="bg-gradient-to-r from-stone-600 to-stone-800 bg-clip-text text-transparent">
              Handcrafted Candles
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Discover our collection of artisanal candles made with premium soy wax and natural fragrances. 
            Transform your home into a sanctuary of warmth and tranquility.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button className="group bg-stone-600 hover:bg-stone-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-2">
              Shop Collection
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="border-2 border-stone-600 text-stone-600 hover:bg-stone-600 hover:text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300">
              Learn Our Story
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🕯️</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Premium Quality</h3>
              <p className="text-gray-600 text-sm">Made with 100% natural soy wax and cotton wicks</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌿</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Eco-Friendly</h3>
              <p className="text-gray-600 text-sm">Sustainable materials and recyclable packaging</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✨</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Long Lasting</h3>
              <p className="text-gray-600 text-sm">Up to 50 hours of beautiful fragrance</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-stone-600 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-stone-600 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
