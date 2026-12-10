import React, { useState } from 'react';
import { X, Trash2, MessageCircle, ShoppingBag } from 'lucide-react';

export default function CartDrawer({ 
  isOpen, 
  onClose, 
  cartItems, 
  onUpdateQty, 
  onRemoveItem 
}) {
  const [formData, setFormData] = useState({
    buyerName: '',
    storeName: '',
    city: '',
    whatsappNum: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    // Validate inputs
    if (!formData.buyerName || !formData.storeName || !formData.city) {
      alert('Please fill out the Buyer Name, Store Name, and City fields.');
      return;
    }

    // Format WhatsApp message
    const storeWhatsAppNumber = '917798626202';
    
    let messageText = `*New Wholesale Inquiry - R.R Kids*\n\n`;
    messageText += `*Buyer Details:*\n`;
    messageText += `• Name: ${formData.buyerName}\n`;
    messageText += `• Store Name: ${formData.storeName}\n`;
    messageText += `• City: ${formData.city}\n`;
    if (formData.whatsappNum) {
      messageText += `• Phone/WA: ${formData.whatsappNum}\n`;
    }
    if (formData.message) {
      messageText += `• Notes: ${formData.message}\n`;
    }
    
    messageText += `\n*Inquiry Catalog Items:*\n`;
    
    cartItems.forEach((item, index) => {
      const colorLabel = item.selectedColor ? ` - Color: ${item.selectedColor}` : '';
      messageText += `${index + 1}. ${item.name}${colorLabel} (${item.category})\n`;
      messageText += `   - Pack Type: ${item.packInfo}\n`;
      messageText += `   - Quantity: ${item.quantity} Pack(s)\n`;
    });

    const totalPacks = cartItems.reduce((acc, item) => acc + item.quantity, 0);
    messageText += `\n*Total Ordered:* ${totalPacks} Pack(s)\n\n`;
    messageText += `Please share the price list and availability. Thank you!`;

    // Encode text and open WhatsApp link
    const encodedMessage = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/${storeWhatsAppNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <>
      <div className={`cart-drawer-overlay ${isOpen ? 'active' : ''}`} onClick={onClose}></div>
      
      <div className={`cart-drawer ${isOpen ? 'active' : ''}`}>
        <div className="cart-drawer-header">
          <div className="cart-drawer-title">
            <ShoppingBag size={20} className="text-primary" />
            <span>Inquiry Cart ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})</span>
          </div>
          <button className="cart-drawer-close" onClick={onClose} aria-label="Close drawer">
            <X size={22} />
          </button>
        </div>

        <div className="cart-drawer-body">
          {cartItems.length === 0 ? (
            <div className="cart-empty-state">
              <ShoppingBag className="cart-empty-icon" size={48} />
              <p>Your inquiry list is empty.</p>
              <p style={{ fontSize: '0.85rem', marginTop: '10px' }}>Explore products and add them to get custom quotes.</p>
            </div>
          ) : (
            <>
              <div className="cart-items-list">
                {cartItems.map((item) => {
                  const itemKey = item.cartKey || String(item.id);
                  return (
                  <div key={itemKey} className="cart-item">
                    <div className="cart-item-image-wrapper">
                      <img
                        src={item.image}
                        alt={item.selectedColor ? `${item.name} - ${item.selectedColor}` : item.name}
                        className="cart-item-image"
                      />
                    </div>
                    
                    <div className="cart-item-info">
                      <h4 className="cart-item-name">{item.name}</h4>
                      {item.selectedColor && (
                        <p className="cart-item-color">Color: {item.selectedColor}</p>
                      )}
                      <p className="cart-item-details">{item.packInfo}</p>
                      
                      <div className="cart-item-qty-row">
                        <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>Packs:</span>
                        <div className="qty-controls" style={{ height: '30px' }}>
                          <button 
                            className="qty-btn" 
                            style={{ width: '28px', height: '28px' }}
                            onClick={() => onUpdateQty(itemKey, item.quantity - 1)}
                            disabled={item.quantity <= (item.minOrderQty || 1)}
                          >
                            -
                          </button>
                          <span className="qty-value" style={{ width: '30px', fontSize: '0.85rem' }}>{item.quantity}</span>
                          <button 
                            className="qty-btn" 
                            style={{ width: '28px', height: '28px' }}
                            onClick={() => onUpdateQty(itemKey, item.quantity + 1)}
                          >
                            +
                          </button>
                        </div>
                        
                        <button 
                          className="cart-item-remove" 
                          onClick={() => onRemoveItem(itemKey)}
                          aria-label="Remove item"
                          style={{ marginLeft: 'auto' }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                  );
                })}
              </div>

              <div className="inquiry-form-panel">
                <h3 className="inquiry-form-title">Wholesale Inquiry Details</h3>
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="buyerName">Your Name *</label>
                    <input 
                      type="text" 
                      id="buyerName"
                      name="buyerName"
                      value={formData.buyerName}
                      onChange={handleInputChange}
                      placeholder="e.g. Bharat Rijhwani" 
                      className="form-input"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="storeName">Store / Business Name *</label>
                    <input 
                      type="text" 
                      id="storeName"
                      name="storeName"
                      value={formData.storeName}
                      onChange={handleInputChange}
                      placeholder="e.g. Radhe Kids Store" 
                      className="form-input"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="city">City / State *</label>
                    <input 
                      type="text" 
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="e.g. Ulhasnagar, MH" 
                      className="form-input"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="whatsappNum">Your WhatsApp Number (Optional)</label>
                    <input 
                      type="tel" 
                      id="whatsappNum"
                      name="whatsappNum"
                      value={formData.whatsappNum}
                      onChange={handleInputChange}
                      placeholder="e.g. +91 9876543210" 
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="message">Special Instructions / Custom Notes</label>
                    <textarea 
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="e.g. Need different sizes, urgent delivery info, color preferences" 
                      className="form-input form-textarea"
                    />
                  </div>

                  <button type="submit" className="btn btn-secondary whatsapp-submit-btn">
                    <MessageCircle size={18} /> Send Inquiry via WhatsApp
                  </button>
                </form>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
