import React from 'react';
import { Eye } from 'lucide-react';

export default function ProductCard({ product, onQuickView }) {
  return (
    <div className="product-card">
      <div className="product-card-image-wrapper" onClick={() => onQuickView(product)}>
        <img 
          src={product.image} 
          alt={product.name} 
          className="product-card-image"
          loading="lazy"
        />
        <div className="product-card-overlay">
          <button type="button" className="btn btn-outline" style={{ background: '#fff' }}>
            <Eye size={18} /> Quick View
          </button>
        </div>
        <span className="badge badge-primary product-card-badge">
          {product.category}
        </span>
      </div>
      
      <div className="product-card-info">
        <span className="product-card-category">{product.category}</span>
        <h3 className="product-card-title">{product.name}</h3>
        <p className="product-card-pack">{product.packInfo}</p>
        <button 
          className="btn btn-outline btn-sm"
          onClick={() => onQuickView(product)}
          style={{ marginTop: 'auto', padding: '8px 16px', fontSize: '0.85rem' }}
        >
          Details & Inquiry
        </button>
      </div>
    </div>
  );
}
