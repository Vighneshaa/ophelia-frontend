'use client';

export default function About() {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 font-serif">
              Our Story
            </h2>
            
            <div className="space-y-6 text-gray-600 leading-relaxed">
              <p className="text-lg">
                Founded in 2020, Ophelia Candles began as a passion project in a small home studio. 
                What started as a love for creating beautiful, fragrant candles has grown into a 
                commitment to bringing warmth and tranquility to homes everywhere.
              </p>
              
              <p>
                Every candle is hand-poured with care using only the finest natural soy wax and 
                premium fragrance oils. We believe that lighting a candle should be more than just 
                illumination – it should be a moment of peace, a ritual of self-care, and a way 
                to transform your space into a sanctuary.
              </p>
              
              <p>
                Our commitment to sustainability means we use eco-friendly materials, recyclable 
                packaging, and support local communities. When you choose Ophelia Candles, you're 
                not just buying a product – you're supporting a small business that cares about 
                quality, craftsmanship, and the environment.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-8 pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="text-2xl font-bold text-stone-600">10K+</div>
                <div className="text-sm text-gray-500">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-stone-600">50+</div>
                <div className="text-sm text-gray-500">Unique Scents</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-stone-600">100%</div>
                <div className="text-sm text-gray-500">Natural Ingredients</div>
              </div>
            </div>
          </div>

          {/* Image/Visual */}
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-stone-100 to-neutral-200 rounded-2xl overflow-hidden">
              {/* Placeholder for image - replace with actual image */}
              <div className="h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="text-8xl mb-4">🕯️</div>
                  <div className="text-2xl font-serif text-stone-700">Handcrafted</div>
                  <div className="text-lg text-gray-600">with Love</div>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-stone-200 rounded-full opacity-60"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-neutral-200 rounded-full opacity-40"></div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mt-16 pt-16 border-t border-gray-200">
          <h3 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-12 font-serif">
            Our Values
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌱</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Sustainability</h4>
              <p className="text-gray-600">
                We're committed to eco-friendly practices, from our natural soy wax to our recyclable packaging.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✋</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Handcrafted Quality</h4>
              <p className="text-gray-600">
                Every candle is carefully hand-poured and inspected to ensure the highest quality standards.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">❤️</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Customer Care</h4>
              <p className="text-gray-600">
                Your satisfaction is our priority. We stand behind every product with exceptional service.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
