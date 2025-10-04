'use client';

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function ProductsPage() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const products = [
    {
      id: 1,
      category: 'Brake Discs',
      name: 'Heavy Duty Brake Disc - 432mm',
      specs: '432mm diameter, ventilated design',
      image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600'
    },
    {
      id: 2,
      category: 'Brake Discs',
      name: 'Standard Brake Disc - 380mm',
      specs: '380mm diameter, solid design',
      image: 'https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=600'
    },
    {
      id: 3,
      category: 'Brake Pads',
      name: 'Semi-Metallic Brake Pads',
      specs: 'High performance, low noise',
      image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600'
    },
    {
      id: 4,
      category: 'Brake Pads',
      name: 'Ceramic Brake Pads',
      specs: 'Long-lasting, dust-free',
      image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600'
    },
    {
      id: 5,
      category: 'Brake Calipers',
      name: 'Dual Piston Caliper',
      specs: 'Heavy duty construction',
      image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600'
    },
    {
      id: 6,
      category: 'Brake Calipers',
      name: 'Single Piston Caliper',
      specs: 'Standard duty application',
      image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600'
    },
    {
      id: 7,
      category: 'Brake Drums',
      name: 'Brake Drum - 420mm',
      specs: '420mm diameter, cast iron',
      image: 'https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=600'
    },
    {
      id: 8,
      category: 'Brake Drums',
      name: 'Brake Drum - 380mm',
      specs: '380mm diameter, reinforced',
      image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600'
    }
  ];

  const categories = ['All', 'Brake Discs', 'Brake Pads', 'Brake Calipers', 'Brake Drums'];
  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-primary-600 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4">{t.products.pageTitle}</h1>
          <p className="text-xl text-blue-100">{t.products.pageSubtitle}</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Filter */}
        <div className="mb-8 flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-primary-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-primary-50 border border-gray-200'
              }`}
            >
              {cat === 'All' ? t.products.all : cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all overflow-hidden">
              <div className="h-48 overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-5">
                <div className="text-xs text-primary-600 font-semibold mb-2 uppercase">{product.category}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{product.specs}</p>
                <button className="w-full bg-primary-600 hover:bg-primary-700 text-white py-2 rounded-lg font-semibold transition-colors">
                  {t.products.viewDetails}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
