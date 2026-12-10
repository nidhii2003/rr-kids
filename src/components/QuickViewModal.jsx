import React, { useState, useEffect } from 'react';
import { X, Plus, Minus, ShoppingCart } from 'lucide-react';

export default function QuickViewModal({ product, isOpen, onClose, onAddToInquiry }) {
  const [quantity, setQuantity] = useState(1);

  // Reset quantity to minimum order quantity when product changes
  useEffect(() => {
    if (product) {
      setQuantity(product.minOrderQty || 1);
    }
  }, [product]);

  if (!isOpen || !product) return null;

  const handleIncrement = () => {
    setQuantity(prev => prev + 1);
  };

  const handleDecrement = () => {
    setQuantity(prev => (prev > (product.minOrderQty || 1) ? prev - 1 : prev));
  };

  const handleAddClick = () => {
    onAddToInquiry(product, quantity);
    onClose();
  };

  return (
    <div className={`modal-overlay ${isOpen ? 'active' : ''}`} onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>
        
        <div className="modal-image-wrapper">
          <img src={product.image} alt={product.name} className="modal-image" />
        </div>
        
        <div className="modal-info-panel">
          <span className="modal-category">{product.category}</span>
          <h2 className="modal-title">{product.name}</h2>
          <p className="modal-description">{product.description}</p>
          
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
