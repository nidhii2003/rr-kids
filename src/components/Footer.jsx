import React from 'react';
import { Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <h3 className="footer-logo">R.R <span>Kids</span></h3>
            <p className="footer-tagline">"Peaceful Mind with Grateful Hearts"</p>
            <p style={{ color: '#a0aec0', fontSize: '0.85rem' }}>Premium wholesaling childrens fashion solutions since 2005.</p>
          </div>
          
          <div className="footer-socials">
            <a 
              href="https://www.facebook.com/share/16UXDCbbqQ/" 
              className="social-btn facebook" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Facebook Page"
            >
              {/* Inline Facebook SVG */}
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0 -5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
            <a 
              href="https://www.instagram.com/rijhwanibharat?igsh=aWcxbWQ1NzAyemp3" 
              className="social-btn instagram" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Instagram Profile"
            >
              {/* Inline Instagram SVG */}
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a 
              href="https://wa.me/+917798626202" 
              className="social-btn whatsapp" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="WhatsApp Store Contact"
            >
              <Phone size={20} />
            </a>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p className="copyright">&copy; {new Date().getFullYear()} Nidhi Rijhwani. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
