import React, { useState, useEffect } from 'react';
import { X, Plus, Minus, ShoppingCart } from 'lucide-react';

export default function QuickViewModal({ product, initialColor, isOpen, onClose, onAddToInquiry }) {
  const [quantity, setQuantity] = useState(1);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);

  // Reset quantity and selected color when product or initialColor changes
  useEffect(() => {
    if (product) {
      setQuantity(product.minOrderQty || 1);
      const colors = product.colors || [];
      const initialIndex = initialColor
        ? colors.findIndex((c) => c.name === initialColor.name)
        : 0;
      setSelectedColorIndex(initialIndex >= 0 ? initialIndex : 0);
    }
  }, [product, initialColor]);

  if (!isOpen || !product) return null;

  const colors = product.colors || [];
  const activeColor = colors[selectedColorIndex] || null;
  const displayImage = activeColor?.image || product.image;

  const handleIncrement = () => {
    setQuantity(prev => prev + 1);
  };

  const handleDecrement = () => {
    setQuantity(prev => (prev > (product.minOrderQty || 1) ? prev - 1 : prev));
  };

  const handleAddClick = () => {
    onAddToInquiry(product, quantity, activeColor);
    onClose();
  };

  return (
    <div className={`modal-overlay ${isOpen ? 'active' : ''}`} onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>
        
        <div className="modal-image-wrapper">
          <img
            src={displayImage}
            alt={activeColor ? `${product.name} - ${activeColor.name}` : product.name}
            className="modal-image"
          />
        </div>
        
        <div className="modal-info-panel">
          <span className="modal-category">{product.category}</span>
          <h2 className="modal-title">{product.name}</h2>
          <p className="modal-description">{product.description}</p>

          {colors.length > 0 && (
            <div className="modal-color-section">
              <span className="modal-color-label">
                Color: <strong>{activeColor?.name}</strong>
              </span>
              <div className="modal-color-options" role="radiogroup" aria-label="Choose product color">
                {colors.map((color, index) => (
                  <button
                    key={color.name}
                    type="button"
                    role="radio"
                    aria-checked={index === selectedColorIndex}
                    className={`color-option-btn ${index === selectedColorIndex ? 'active' : ''}`}
                    onClick={() => setSelectedColorIndex(index)}
                  >
                    <span
                      className="color-option-dot"
                      style={{ backgroundColor: color.hex }}
                      aria-hidden="true"
                    />
                    <span>{color.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
          
          <div className="modal-pack-info">
            <strong>Wholesale Packaging Specifications</strong>
            <p>{product.packInfo}</p>
            <span style={{ fontSize: '0.8rem', color: '#718096', display: 'block', marginTop: '4px' }}>
              * Wholesaler note: Sold in bundle packs containing all standard sizes.
            </span>
          </div>
          
          <div className="qty-selector">
            <span className="qty-label">Order Quantity (Packs):</span>
            <div className="qty-controls">
              <button 
                className="qty-btn" 
                onClick={handleDecrement}
                disabled={quantity <= (product.minOrderQty || 1)}
                aria-label="Decrease quantity"
              >
                <Minus size={16} />
              </button>
              <span className="qty-value">{quantity}</span>
              <button 
                className="qty-btn" 
                onClick={handleIncrement}
                aria-label="Increase quantity"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>
          
          <div style={{ fontSize: '0.8rem', color: '#e53e3e', fontWeight: 600, marginBottom: '15px' }}>
            {quantity < (product.minOrderQty || 1) && `* Minimum order for this item is ${product.minOrderQty} packs.`}
          </div>

          <button className="btn btn-secondary" onClick={handleAddClick}>
            <ShoppingCart size={18} /> Add to Inquiry List
          </button>
        </div>
      </div>
    </div>
  );
}
