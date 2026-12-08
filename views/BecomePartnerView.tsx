
import React from 'react';

interface BecomePartnerViewProps {
  onJoin: () => void;
  onLogin: () => void;
  onBack: () => void;
}

const BecomePartnerView: React.FC<BecomePartnerViewProps> = ({ onJoin, onLogin, onBack }) => {
  return (
    <div className="partner-view-container">
      <div className="partner-header">
        <button onClick={onBack} className="btn-back-browse transition-pop">
          <div className="back-icon-box pop-border transition-pop">
            <i className="fa-solid fa-arrow-left"></i>
          </div>
          BACK TO BROWSE
        </button>

        <button onClick={onLogin} className="btn-login-link transition-pop">
          ALREADY A PARTNER? LOGIN
        </button>
      </div>

      <div className="partner-content-grid">
        <div className="partner-info-col">
          <div className="partner-hero-box pop-border pop-shadow">
            <h1 className="partner-hero-title">PARTNER WITH POP</h1>
          </div>
          <p className="partner-hero-subtitle">
            PUT YOUR SHOP ON THE MAP. REACH THOUSANDS OF LOCAL SAVERS EVERY DAY.
          </p>

          <ul className="feature-list">
            <li className="feature-item">
              <div className="feature-icon-box bg-yellow-400 pop-border pop-shadow">
                <i className="fa-solid fa-calendar-check"></i>
              </div>
              <div>
                <h3 className="feature-title">DAILY CALENDAR</h3>
                <p className="feature-desc">Your offers scheduled and visible to the city.</p>
              </div>
            </li>
            <li className="feature-item">
              <div className="feature-icon-box bg-cyan-400 pop-border pop-shadow">
                <i className="fa-solid fa-wand-magic-sparkles"></i>
              </div>
              <div>
                <h3 className="feature-title">AI MARKETING</h3>
                <p className="feature-desc">Gemini-powered copy for your campaigns.</p>
              </div>
            </li>
            <li className="feature-item">
              <div className="feature-icon-box bg-rose-500 text-white pop-border pop-shadow">
                <i className="fa-solid fa-shield-check"></i>
              </div>
              <div>
                <h3 className="feature-title">LEGIT VERIFIED</h3>
                <p className="feature-desc">Gain trust with an official 'Verified' badge.</p>
              </div>
            </li>
          </ul>

          <div className="partner-cta-box">
            <button onClick={onJoin} className="btn-join-huge pop-border pop-shadow transition-pop">
              START VERIFICATION <i className="fa-solid fa-arrow-right" style={{ marginLeft: '0.5rem' }}></i>
            </button>
            <p className="partner-disclaimer">Registration takes 2 minutes. Admin approval within 24 hours.</p>
          </div>
        </div>

        <div className="partner-image-wrapper">
          <div className="partner-image-box pop-border pop-shadow">
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800"
              className="partner-image pop-border"
              alt="Shop interior"
            />
            <div className="partner-badge-bl pop-border pop-shadow">
              <p className="partner-badge-text">NO SETUP<br />FEES.</p>
            </div>
            <div className="partner-badge-tr pop-border pop-shadow">
              <p className="partner-badge-text">GROW<br />FAST.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BecomePartnerView;
