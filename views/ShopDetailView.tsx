
import React from 'react';
import { Shop, Offer, City } from '../types';
import { CATEGORIES } from '../constants';

interface ShopDetailViewProps {
  shop: Shop;
  offers: Offer[];
  cities: City[];
  onBack: () => void;
}

const ShopDetailView: React.FC<ShopDetailViewProps> = ({ shop, offers, cities, onBack }) => {
  const category = CATEGORIES.find(c => c.id === shop.categoryId);
  const city = cities.find(c => c.id === shop.cityId);

  const mapEmbedUrl = `https://maps.google.com/maps?q=${shop.location.lat},${shop.location.lng}&z=15&output=embed`;
  const navigationUrl = `https://www.google.com/maps/search/?api=1&query=${shop.location.lat},${shop.location.lng}`;

  return (
    <div className="shop-detail-container">
      <button onClick={onBack} className="btn-back-nav transition-pop">
        <div className="back-nav-icon pop-border transition-pop">
          <i className="fa-solid fa-arrow-left"></i>
        </div>
        BACK
      </button>

      <div className="shop-detail-grid">
        <div className="shop-info-col">
          <section className="shop-hero-card pop-border pop-shadow">
            <div className="shop-hero-bg-accent pop-border"></div>

            <div className="shop-hero-content">
              <div className="shop-hero-icon-box pop-border pop-shadow transition-pop">
                <i className={`fa-solid ${category?.icon || 'fa-store'}`}></i>
              </div>
              <div className="shop-hero-text">
                <div className="shop-hero-title-row">
                  <h1 className="shop-hero-title">{shop.name}</h1>
                  {shop.status === 'VERIFIED' && (
                    <div className="verified-badge-inline pop-border">
                      <i className="fa-solid fa-check-double"></i> VERIFIED
                    </div>
                  )}
                </div>
                <p className="shop-hero-address">
                  <i className="fa-solid fa-map-pin text-rose-500"></i>
                  {shop.address}
                </p>
                <div className="shop-hero-actions">
                  <button className="btn-contact-action pop-border pop-shadow transition-pop">
                    <i className="fa-solid fa-phone mr-2"></i> CONTACT
                  </button>
                  {shop.website && (
                    <a href={shop.website} target="_blank" rel="noopener noreferrer" className="btn-website-action pop-border pop-shadow-sm transition-pop">
                      WEBSITE
                    </a>
                  )}
                </div>
              </div>
            </div>
          </section>

          <section className="live-offers-section">
            <h3 className="live-offers-title">
              LIVE <span className="live-offers-title-highlight">&nbsp;OFFERS</span>
            </h3>
            <div className="detail-offers-list">
              {offers.map(offer => (
                <div key={offer.id} className="detail-offer-card pop-border hover:pop-shadow transition-pop">
                  <div className="detail-offer-image-box pop-border">
                    <img src={offer.imageUrl} className="detail-offer-image" alt={offer.title} />
                  </div>
                  <div className="detail-offer-content">
                    <div className="detail-offer-header">
                      <h4 className="detail-offer-title">{offer.title}</h4>
                      <span className="detail-offer-discount pop-border">{offer.discountValue}</span>
                    </div>
                    <p className="detail-offer-desc">{offer.description}</p>
                    <div className="detail-offer-footer">
                      <div className="detail-offer-expiry">
                        <span>UNTIL {new Date(offer.endDate).toLocaleDateString()}</span>
                      </div>
                      <button className="btn-claim-deal pop-border transition-pop shadow-sm">
                        CLAIM DEAL
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {offers.length === 0 && (
                <div className="empty-offers-box pop-border">
                  <p className="empty-offers-text">No active offers right now.</p>
                </div>
              )}
            </div>
          </section>
        </div>

        <div className="shop-sidebar">
          <section className="location-card pop-border pop-shadow">
            <h3 className="location-title">LOCATION</h3>
            <div className="map-container pop-border">
              <iframe
                title="Shop Location"
                src={mapEmbedUrl}
                allowFullScreen
                className="map-iframe"
              ></iframe>
            </div>
            <a href={navigationUrl} target="_blank" rel="noopener noreferrer" className="btn-navigate-action pop-border pop-shadow-sm transition-pop">
              <i className="fa-solid fa-diamond-turn-right"></i> NAVIGATE NOW
            </a>
          </section>

          <section className="hours-card pop-border pop-shadow">
            <h3 className="hours-title">STORE HOURS</h3>
            <div className="hours-list">
              <div className="hours-row">
                <span>WEEKDAYS</span>
                <span className="hours-badge hours-badge-yellow">10AM - 9PM</span>
              </div>
              <div className="hours-row">
                <span>SATURDAY</span>
                <span className="hours-badge hours-badge-cyan">10AM - 11PM</span>
              </div>
              <div className="hours-row" style={{ borderBottom: 'none' }}>
                <span>SUNDAY</span>
                <span className="hours-closed">CLOSED</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ShopDetailView;
