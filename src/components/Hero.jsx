import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function Hero({ onExploreClick }) {
  return (
    <section className="hero" id="home">
      <div className="container hero-container">
        <div className="hero-content">
          <span className="badge badge-primary" style={{ marginBottom: '15px' }}>Wholesale Kids Fashion since 2005</span>
          <h1>Beautiful clothing that <span>grows</span> with your child</h1>
          <p>Ulhasnagar's favorite kids wear manufacturer and wholesaler. Premium fabrics, vibrant colors, and durable designs for boys & girls.</p>
          <button onClick={onExploreClick} className="btn">
            View Collection <ArrowRight size={18} />
          </button>
        </div>
        <div className="hero-image-wrapper">
          <div className="hero-image-frame">
            <img src="images/bharat.jpeg" alt="Bharat Rijhwani R.R Kids Store owner" />
          </div>
          <div className="hero-circle-accent"></div>
        </div>
      </div>
    </section>
  );
}
