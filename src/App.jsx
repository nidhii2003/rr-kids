import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import EventSlider from './components/EventSlider';
import ProductCatalog from './components/ProductCatalog';
import QuickViewModal from './components/QuickViewModal';
import CartDrawer from './components/CartDrawer';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { ShoppingBag, ArrowUp } from 'lucide-react';

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [toasts, setToasts] = useState([]);

  // Read saved cart items on boot
  useEffect(() => {
    const savedCart = localStorage.getItem('rr_inquiry_cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse cart items', e);
      }
    }
  }, []);

  // Save cart items when changed
  const saveCart = (items) => {
    setCartItems(items);
    localStorage.setItem('rr_inquiry_cart', JSON.stringify(items));
  };

  // Toast notifier helper
  const showToast = (message) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  const handleAddToInquiry = (product, quantity, color = null) => {
    const colorName = color?.name || null;
    const itemImage = color?.image || product.image;
    const cartKey = colorName ? `${product.id}::${colorName}` : String(product.id);
    const existingIndex = cartItems.findIndex(
      (item) => (item.cartKey || String(item.id)) === cartKey
    );
    const newCart = [...cartItems];

    if (existingIndex > -1) {
      newCart[existingIndex] = {
        ...newCart[existingIndex],
        quantity: newCart[existingIndex].quantity + quantity,
      };
    } else {
      newCart.push({
        ...product,
        image: itemImage,
        selectedColor: colorName,
        cartKey,
        quantity,
      });
    }

    saveCart(newCart);
    showToast(
      `Added ${quantity} pack(s) of ${product.name}${colorName ? ` (${colorName})` : ''} to inquiry list!`
    );
  };

  const handleUpdateQty = (itemKey, quantity) => {
    const newCart = cartItems.map((item) => {
      if ((item.cartKey || String(item.id)) === itemKey) {
        return { ...item, quantity: Math.max(item.minOrderQty || 1, quantity) };
      }
      return item;
    });
    saveCart(newCart);
  };

  const handleRemoveItem = (itemKey) => {
    const itemToRemove = cartItems.find(
      (item) => (item.cartKey || String(item.id)) === itemKey
    );
    const newCart = cartItems.filter(
      (item) => (item.cartKey || String(item.id)) !== itemKey
    );
    saveCart(newCart);
    if (itemToRemove) {
      const colorSuffix = itemToRemove.selectedColor ? ` (${itemToRemove.selectedColor})` : '';
      showToast(`Removed ${itemToRemove.name}${colorSuffix} from inquiry list.`);
    }
  };

  const handleQuickView = (product, color = null) => {
    setSelectedProduct(product);
    setSelectedColor(color);
    setIsModalOpen(true);
  };

  // Lock background scroll when modal or cart drawer is open
  useEffect(() => {
    document.body.style.overflow = (isCartOpen || isModalOpen) ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen, isModalOpen]);

  // Scroll section listener to highlight active nav link & toggle back-to-top FAB
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 200);

      const sections = ['home', 'about', 'products', 'events', 'contact'];
      const headerHeight = document.querySelector('header')?.offsetHeight || 80;
      const scrollPos = window.scrollY + headerHeight + 40;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToTop = () => {
    setActiveSection('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="app-wrapper">
      <Header 
        cartCount={totalCartCount} 
        onCartClick={() => setIsCartOpen(true)}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      <main>
        <Hero onExploreClick={() => {
          setActiveSection('products');
          const productSec = document.getElementById('products');
          if (productSec) {
            const headerHeight = document.querySelector('header')?.offsetHeight || 80;
            window.scrollTo({
              top: productSec.offsetTop - headerHeight,
              behavior: 'smooth'
            });
          }
        }} />

        <About />

        <ProductCatalog onQuickView={handleQuickView} />

        <EventSlider />

        <Contact />
      </main>

      <Footer />

      {/* Bottom-right floating action buttons */}
      {(showScrollTop || totalCartCount > 0) && (
        <div className="fab-stack">
          {showScrollTop && (
            <button
              type="button"
              className="scroll-top-btn"
              onClick={handleScrollToTop}
              aria-label="Scroll back to top"
              title="Back to top"
            >
              <ArrowUp size={22} />
            </button>
          )}

          {totalCartCount > 0 && (
            <button 
              className="floating-cart" 
              onClick={() => setIsCartOpen(true)}
              aria-label="Open Inquiry Cart"
            >
              <ShoppingBag size={24} />
              <span className="floating-cart-badge">{totalCartCount}</span>
            </button>
          )}
        </div>
      )}

      {/* Slide-out Cart Drawer */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
      />

      {/* Quick View Modal */}
      <QuickViewModal 
        product={selectedProduct}
        initialColor={selectedColor}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddToInquiry={handleAddToInquiry}
      />

      {/* Toast popup notifications */}
      <div className="toast-container">
        {toasts.map(toast => (
          <div key={toast.id} className="toast">
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
