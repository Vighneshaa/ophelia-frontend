'use client';

import { useState, useEffect } from 'react';
import { FiStar, FiShoppingCart, FiHeart } from 'react-icons/fi';
import { useCart } from '../contexts/CartContext';
import { Product as ProductType } from '../types';

// Convert mock data to match ProductType interface
const convertToProductType = (mockProduct: any): ProductType => ({
  ...mockProduct,
  category: 'candles',
  images: mockProduct.images.map((img: any) => img.url),
  stock: 10,
  ratings: mockProduct.rating,
  specifications: {
    ...mockProduct.specifications,
    size: '3.5" x 4"',
    weight: '12 oz'
  },
  isFeatured: true,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
});

export default function FeaturedProducts() {
  const [products, setProducts] = useState<ProductType[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    // Mock API call - replace with actual API call later
    const fetchFeaturedProducts = async () => {
      try {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Mock data
        const mockProductsRaw = [
          {
            id: '1',
            name: 'Vanilla Dreams Candle',
            description: 'A luxurious vanilla-scented candle that fills your space with warmth and comfort.',
            price: 24.99,
            originalPrice: 29.99,
            images: [{ url: '/api/placeholder/400/400', alt: 'Vanilla Dreams Candle' }],
            rating: { average: 4.8, count: 24 },
            specifications: { burnTime: '40-45 hours', scent: 'Vanilla' }
          },
          {
            id: '2',
            name: 'Ocean Breeze Candle',
            description: 'Transport yourself to the seaside with this refreshing ocean-inspired candle.',
            price: 22.99,
            originalPrice: 26.99,
            images: [{ url: '/api/placeholder/400/400', alt: 'Ocean Breeze Candle' }],
            rating: { average: 4.6, count: 18 },
            specifications: { burnTime: '35-40 hours', scent: 'Ocean Breeze' }
          },
          {
            id: '3',
            name: 'Lavender Serenity Candle',
            description: 'Unwind and relax with the calming scent of pure lavender.',
            price: 26.99,
            images: [{ url: '/api/placeholder/400/400', alt: 'Lavender Serenity Candle' }],
            rating: { average: 4.9, count: 31 },
            specifications: { burnTime: '45-50 hours', scent: 'Lavender' }
          }
        ];
        
        const mockProducts = mockProductsRaw.map(convertToProductType);
        setProducts(mockProducts);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching products:', error);
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <FiStar
        key={i}
        size={16}
        className={i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}
      />
    ));
  };

  if (loading) {
    return (
      <section id="products" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Products</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 aspect-square rounded-lg mb-4"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="products" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-serif">
            Featured Products
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our most popular candles, carefully crafted to bring warmth and ambiance to your home
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
            >
              {/* Product Image */}
              <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-stone-50 to-neutral-100">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-48 h-48 bg-gradient-to-br from-stone-200 to-neutral-300 rounded-full opacity-60"></div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl">🕯️</div>
                </div>
                
                {/* Wishlist button */}
                <button className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md hover:bg-red-50 transition-colors group">
                  <FiHeart className="text-gray-600 group-hover:text-red-500 transition-colors" size={20} />
                </button>

                {/* Sale badge */}
                {product.originalPrice && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Sale
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-stone-600 transition-colors">
                  {product.name}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {product.description}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    {renderStars(product.ratings.average)}
                  </div>
                  <span className="text-sm text-gray-500">
                    {product.ratings.average} ({product.ratings.count} reviews)
                  </span>
                </div>

                {/* Specifications */}
                <div className="flex justify-between text-sm text-gray-500 mb-4">
                  <span>🕐 {product.specifications.burnTime}</span>
                  <span>🌸 {product.specifications.scent}</span>
                </div>

                {/* Price and Add to Cart */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-stone-600">
                      ${product.price}
                    </span>
                    {product.originalPrice && (
                      <span className="text-lg text-gray-400 line-through">
                        ${product.originalPrice}
                      </span>
                    )}
                  </div>
                  
                  <button 
                    onClick={() => addToCart(product)}
                    className="bg-stone-600 hover:bg-stone-700 text-white p-3 rounded-full transition-colors shadow-lg hover:shadow-xl group"
                    title="Add to cart"
                  >
                    <FiShoppingCart size={20} className="group-hover:scale-110 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="bg-stone-600 hover:bg-stone-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
}
