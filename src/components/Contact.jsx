import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-subtitle">Get In Touch</span>
          <h2 className="section-title">Visit Our Store</h2>
        </div>

        <div className="contact-grid">
          <div className="contact-info-panel">
            <h3>Store Information</h3>
            <p style={{ color: '#718096', marginBottom: '20px' }}>
              We are premium children's wear wholesalers in Ulhasnagar. Visit our physical store or message us online to discuss customized bulk order supplies.
            </p>
            
            <ul className="contact-list">
              <li className="contact-item">
                <div className="contact-item-icon">
                  <MapPin size={20} />
                </div>
                <div className="contact-item-details">
                  <strong>Address</strong>
                  <p>Nana-Nani Park, Ganesh Nagar, Ulhasnagar-1, Maharashtra, India</p>
                </div>
              </li>

              <li className="contact-item">
                <div className="contact-item-icon">
                  <Phone size={20} />
                </div>
                <div className="contact-item-details">
                  <strong>WhatsApp Inquiry</strong>
                  <a href="https://wa.me/+917798626202" target="_blank" rel="noopener noreferrer">
                    +91 7798626202
                  </a>
                </div>
              </li>

              <li className="contact-item">
                <div className="contact-item-icon">
                  {/* Inline Instagram SVG */}
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </div>
                <div className="contact-item-details">
                  <strong>Instagram</strong>
                  <a href="https://www.instagram.com/shree_radhe_radhe_kids?igsh=MW8yaWhwcTN3dTMzcA==" target="_blank" rel="noopener noreferrer">
                    @shree_radhe_radhe_kids
                  </a>
                </div>
              </li>

              <li className="contact-item">
                <div className="contact-item-icon">
                  {/* Inline Facebook SVG */}
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0 -5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </div>
                <div className="contact-item-details">
                  <strong>Facebook</strong>
                  <a href="https://www.facebook.com/share/19hFogjKYa/" target="_blank" rel="noopener noreferrer">
                    Shree Radhe Radhe Kids
                  </a>
                </div>
              </li>

              <li className="contact-item">
                <div className="contact-item-icon">
                  <Mail size={20} />
                </div>
                <div className="contact-item-details">
                  <strong>Email</strong>
                  <a href="mailto:shreeradheradhekids@yahoo.com">
                    shreeradheradhekids@yahoo.com
                  </a>
                </div>
              </li>
            </ul>
          </div>

          <div className="map-card">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.123456789012!2d73.1612618!3d19.2357939!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7958406d235ef:0xeaf30ffad8a7147!2sShree+Radhe+Radhe+Kids+%28SRR+KIDS+LLP%29!5e0!3m2!1sen!2sin!4v1234567890123" 
              title="R.R Kids Location Map"
              allowFullScreen="" 
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
