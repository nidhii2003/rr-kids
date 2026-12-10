import React, { useState, useMemo } from 'react';
import { Search, Info } from 'lucide-react';
import ProductCard from './ProductCard';
import { products } from '../data/products';

const CATEGORIES = [
  'All',
  'Casual',
  'Semi Formals',
  'Trendy Trads',
  'Royal Looks',
  'Modi Jacket',
  'Cargo Pant Shirt',
  'Checks',
];

export default function ProductCatalog({ onQuickView }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
      const query = searchTerm.toLowerCase();
      const matchesSearch = product.name.toLowerCase().includes(query) ||
                            product.description.toLowerCase().includes(query) ||
                            (product.colors?.some((c) => c.name.toLowerCase().includes(query)) ?? false);
      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, activeCategory]);

  return (
    <section id="products" className="section">
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-subtitle">Our Collection</span>
          <h2 className="section-title">Explore Our Products</h2>
        </div>

        <div className="catalog-controls">
          <div className="search-box">
            <Search className="search-icon" size={20} />
            <input 
              type="text" 
              placeholder="Search products by style, name..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-group">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="products-grid animate__animated animate__fadeIn">
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onQuickView={onQuickView} 
              />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <Info className="no-results-icon" />
            <h3>No products found</h3>
            <p style={{ color: '#718096', marginTop: '10px' }}>
              We couldn't find any products matching "{searchTerm}" under the "{activeCategory}" category.
            </p>
            <button 
              className="btn btn-outline" 
              style={{ marginTop: '20px' }}
              onClick={() => { setSearchTerm(''); setActiveCategory('All'); }}
            >
              Reset Filters
            </button>
          </div>
        )}
        
        <div style={{ marginTop: '50px', textAlign: 'center', color: '#718096' }}>
          <p>And many more styles in our local store! Contact us directly for bulk wholesale queries.</p>
        </div>
      </div>
    </section>
  );
}
