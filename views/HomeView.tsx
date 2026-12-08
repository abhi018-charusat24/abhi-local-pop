
import React, { useMemo } from 'react';
import { City, Category, Shop, Offer } from '../types';
import { isWithinRange } from '../utils';

interface HomeViewProps {
  cities: City[];
  categories: Category[];
  shops: Shop[];
  offers: Offer[];
  selectedCityId: string | null;
  onCityChange: (id: string) => void;
  selectedCategoryId: string | null;
  onCategoryChange: (id: string | null) => void;
  viewingDate: string;
  onDateChange: (date: string) => void;
  onShopClick: (id: string) => void;
}

const HomeView: React.FC<HomeViewProps> = ({
  cities, categories, shops, offers,
  selectedCityId, onCityChange,
  selectedCategoryId, onCategoryChange,
  viewingDate, onDateChange,
  onShopClick
}) => {
  const filteredOffers = useMemo(() => {
    return offers.filter(offer => {
      const shop = shops.find(s => s.id === offer.shopId);
      if (!shop) return false;
      const cityMatch = !selectedCityId || shop.cityId === selectedCityId;
      const categoryMatch = !selectedCategoryId || shop.categoryId === selectedCategoryId;
      const dateMatch = isWithinRange(viewingDate, offer.startDate, offer.endDate);
      return cityMatch && categoryMatch && dateMatch;
    });
  }, [offers, shops, selectedCityId, selectedCategoryId, viewingDate]);

  const today = new Date(viewingDate);
  const calendarDays = useMemo(() => {
    const days = [];
    for (let i = -3; i <= 3; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() + i);
      days.push(d);
    }
    return days;
  }, [viewingDate]);

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section pop-border pop-shadow">
        <div className="hero-bg-icon">
          <i className="fa-solid fa-tag"></i>
        </div>

        <div className="hero-content">
          <h1 className="hero-title">
            SAVINGS <span className="hero-title-highlight pop-border">POPPING</span> <br className="hidden md:block" />
            EVERY DAY.
          </h1>
          <p className="hero-subtitle">
            The hottest local deals in your city. Timed to perfection.
          </p>

          <div className="filter-container">
            <div className="city-select-wrapper group">
              <select
                value={selectedCityId || ''}
                onChange={(e) => onCityChange(e.target.value)}
                className="city-select pop-border pop-shadow transition-pop"
              >
                {cities.map(c => <option key={c.id} value={c.id}>{c.name.toUpperCase()}</option>)}
              </select>
              <i className="fa-solid fa-location-crosshairs city-select-icon-l"></i>
              <i className="fa-solid fa-chevron-down city-select-icon-r"></i>
            </div>

            <div className="category-scroll pop-border pop-shadow bg-white">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => onCategoryChange(selectedCategoryId === cat.id ? null : cat.id)}
                  className={`category-btn transition-pop ${selectedCategoryId === cat.id ? 'category-btn-active pop-border' : ''
                    }`}
                >
                  <i className={`fa-solid ${cat.icon} category-icon`}></i>
                  <span className="category-name">{cat.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Calendar Strip */}
      <section className="calendar-section pop-border pop-shadow">
        <div className="calendar-header">
          <h2 className="calendar-title">
            <span className="calendar-title-icon pop-border">
              <i className="fa-solid fa-calendar"></i>
            </span>
            Deal Radar
          </h2>
          <div className="calendar-nav pop-border">
            <button
              onClick={() => {
                const prev = new Date(viewingDate);
                prev.setDate(prev.getDate() - 1);
                onDateChange(prev.toISOString().split('T')[0]);
              }}
              className="btn-calendar-nav pop-border transition-pop"
            >
              <i className="fa-solid fa-arrow-left"></i>
            </button>
            <span className="calendar-date-display">
              {new Date(viewingDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </span>
            <button
              onClick={() => {
                const next = new Date(viewingDate);
                next.setDate(next.getDate() + 1);
                onDateChange(next.toISOString().split('T')[0]);
              }}
              className="btn-calendar-nav pop-border transition-pop"
            >
              <i className="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>

        <div className="calendar-days-scroll">
          {calendarDays.map((d, i) => {
            const dateStr = d.toISOString().split('T')[0];
            const isActive = dateStr === viewingDate;
            const count = offers.filter(o => {
              const s = shops.find(sh => sh.id === o.shopId);
              return s?.cityId === selectedCityId && isWithinRange(dateStr, o.startDate, o.endDate);
            }).length;

            return (
              <button
                key={i}
                onClick={() => onDateChange(dateStr)}
                className={`calendar-day-btn transition-pop pop-border ${isActive ? 'calendar-day-active' : ''
                  }`}
              >
                <span className="day-weekday">{d.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                <span className="day-date">{d.getDate()}</span>
                {count > 0 && (
                  <span className={`day-count ${isActive ? 'day-count-active' : 'day-count-inactive'}`}>
                    {count} DEALS
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Offers Grid */}
      <section className="offers-section">
        <div className="offers-header">
          <h3 className="offers-title">
            HAPPENING <span className="text-fuchsia-600">NOW</span>
          </h3>
        </div>

        {filteredOffers.length > 0 ? (
          <div className="offers-grid">
            {filteredOffers.map(offer => {
              const shop = shops.find(s => s.id === offer.shopId)!;
              return (
                <div
                  key={offer.id}
                  className="offer-card pop-border pop-shadow hover:pop-shadow-hover transition-pop"
                  onClick={() => onShopClick(shop.id)}
                >
                  <div className="offer-image-wrapper pop-border">
                    <img
                      src={offer.imageUrl}
                      alt={offer.title}
                      className="offer-image"
                    />
                    <div className="offer-discount-badge pop-border">
                      {offer.discountValue}
                    </div>
                  </div>
                  <div className="offer-content">
                    <div className="offer-meta">
                      <span className="offer-category">
                        {categories.find(c => c.id === shop.categoryId)?.name}
                      </span>
                      <span className="offer-location">
                        <i className="fa-solid fa-map-pin text-rose-500"></i>
                        {cities.find(c => c.id === shop.cityId)?.name}
                      </span>
                    </div>
                    <h4 className="offer-title">{offer.title}</h4>
                    <p className="offer-shop">@ {shop.name.toUpperCase()}</p>
                    <p className="offer-desc">{offer.description}</p>

                    <div className="offer-footer">
                      <div className="offer-expiry">
                        EXPIRING <span className="text-black">{new Date(offer.endDate).toLocaleDateString()}</span>
                      </div>
                      <button className="btn-grab-deal pop-shadow-sm transition-pop">
                        GRAB IT <i className="fa-solid fa-chevron-right ml-1"></i>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="empty-state pop-border">
            <div className="empty-icon-box pop-border">
              <i className="fa-solid fa-ghost"></i>
            </div>
            <h4 className="empty-title">NOTHING HERE</h4>
            <p className="empty-subtitle">Change the date or pick another category!</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default HomeView;
