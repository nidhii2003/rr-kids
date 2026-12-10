import React, { useState } from 'react';
import { Eye } from 'lucide-react';

export default function ProductCard({ product, onQuickView }) {
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const colors = product.colors || [];
  const activeColor = colors[selectedColorIndex] || null;
  const displayImage = activeColor?.image || product.image;

  return (
    <div className="product-card">
      <div className="product-card-image-wrapper" onClick={() => onQuickView(product, activeColor)}>
        <img 
          src={displayImage} 
          alt={activeColor ? `${product.name} - ${activeColor.name}` : product.name} 
          className="product-card-image"
          loading="lazy"
        />
        <div className="product-card-overlay">
          <button type="button" className="btn btn-outline">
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
        {colors.length > 1 && (
          <div className="card-color-swatches" role="group" aria-label={`Color options for ${product.name}`}>
            {colors.map((color, index) => (
              <button
                key={color.name}
                type="button"
                className={`card-swatch-btn ${index === selectedColorIndex ? 'active' : ''}`}
                style={{ backgroundColor: color.hex }}
                onClick={() => setSelectedColorIndex(index)}
                aria-label={`Select ${color.name} color`}
                aria-pressed={index === selectedColorIndex}
                title={color.name}
              />
            ))}
            <span className="card-color-count">{colors.length} colors</span>
          </div>
        )}
        <p className="product-card-pack">{product.packInfo}</p>
        <button 
          className="btn btn-outline btn-sm"
          onClick={() => onQuickView(product, activeColor)}
          style={{ marginTop: 'auto', padding: '8px 16px', fontSize: '0.85rem' }}
        >
          Details & Inquiry
        </button>
      </div>
    </div>
  );
}
