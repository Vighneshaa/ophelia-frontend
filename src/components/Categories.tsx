'use client';

import { useState, useEffect } from 'react';
import { FiArrowRight } from 'react-icons/fi';

interface Category {
  id: string;
  name: string;
  description: string;
  slug: string;
  image: { url: string; alt: string };
}

export default function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock API call - replace with actual API call later
    const fetchCategories = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 800));
        
        const mockCategories: Category[] = [
          {
            id: '1',
            name: 'Scented Candles',
            description: 'Beautiful candles with amazing fragrances to enhance your mood and atmosphere.',
            slug: 'scented',
            image: { url: '/api/placeholder/300/200', alt: 'Scented Candles Collection' }
          },
          {
            id: '2',
            name: 'Aromatherapy',
            description: 'Therapeutic candles designed to promote relaxation and well-being.',
            slug: 'aromatherapy',
            image: { url: '/api/placeholder/300/200', alt: 'Aromatherapy Candles' }
          },
          {
            id: '3',
            name: 'Seasonal Collection',
            description: 'Special candles for holidays and seasonal celebrations.',
            slug: 'seasonal',
            image: { url: '/api/placeholder/300/200', alt: 'Seasonal Candles' }
          },
          {
            id: '4',
            name: 'Luxury Collection',
            description: 'Premium handcrafted candles made with the finest materials.',
            slug: 'luxury',
            image: { url: '/api/placeholder/300/200', alt: 'Luxury Candles' }
          }
        ];
        
        setCategories(mockCategories);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching categories:', error);
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const categoryIcons = {
    'scented': '🌸',
    'aromatherapy': '🧘‍♀️',
    'seasonal': '🎄',
    'luxury': '✨'
  };

  if (loading) {
    return (
      <section id="categories" className="py-16 bg-gradient-to-b from-stone-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Shop by Category</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 aspect-[4/3] rounded-lg mb-4"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-3/4"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="categories" className="py-16 bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-serif">
            Shop by Category
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our carefully curated collections, each designed to create the perfect atmosphere for every occasion
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <div
              key={category.id}
              className="group cursor-pointer bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
            >
              {/* Category Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-stone-100 to-neutral-200">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-8xl opacity-60">
                    {categoryIcons[category.slug as keyof typeof categoryIcons] || '🕯️'}
                  </div>
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-white rounded-full p-3 shadow-lg">
                      <FiArrowRight className="text-stone-600" size={24} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Category Info */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-stone-600 transition-colors">
                  {category.name}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {category.description}
                </p>

                <div className="flex items-center text-stone-600 font-medium text-sm group-hover:text-stone-700 transition-colors">
                  <span>Explore Collection</span>
                  <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Special Offer Banner */}
        <div className="mt-16 bg-gradient-to-r from-stone-600 to-stone-700 rounded-2xl p-8 md:p-12 text-center text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            New Customer Special
          </h3>
          <p className="text-lg mb-6 opacity-90">
            Get 20% off your first order when you spend $50 or more
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-white text-stone-600 hover:bg-gray-100 px-8 py-3 rounded-full font-semibold transition-colors">
              Shop Now
            </button>
            <span className="text-sm opacity-75">Use code: WELCOME20</span>
          </div>
        </div>
      </div>
    </section>
  );
}
