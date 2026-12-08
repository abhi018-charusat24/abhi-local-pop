
import React, { useState, useRef } from 'react';
import { User, Shop, Offer, VerificationStatus } from '../types';
import { formatDate } from '../utils';
import { generateOfferCopy } from '../lib/ai';
import { CATEGORIES } from '../constants';

interface ShopDashboardProps {
  user: User;
  shop: Shop;
  offers: Offer[];
  onAddOffer: (offer: Omit<Offer, 'id'>) => void;
  onDeleteOffer: (id: string) => void;
}

const ShopDashboard: React.FC<ShopDashboardProps> = ({ user, shop, offers, onAddOffer, onDeleteOffer }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [newOffer, setNewOffer] = useState({
    title: '',
    description: '',
    discountValue: '',
    startDate: formatDate(new Date()),
    endDate: formatDate(new Date()),
    imageUrl: ''
  });

  const handleAiGenerate = async () => {
    setIsGenerating(true);
    const catName = CATEGORIES.find(c => c.id === shop.categoryId)?.name || 'General';
    const result = await generateOfferCopy(shop.name, catName);
    setNewOffer(prev => ({ ...prev, title: result.title, description: result.description }));
    setIsGenerating(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewOffer(prev => ({ ...prev, imageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddOffer({
      ...newOffer,
      shopId: shop.id,
      imageUrl: newOffer.imageUrl || `https://picsum.photos/seed/${Date.now()}/400/300`
    });
    setIsFormOpen(false);
    setNewOffer({
      title: '',
      description: '',
      discountValue: '',
      startDate: formatDate(new Date()),
      endDate: formatDate(new Date()),
      imageUrl: ''
    });
  };

  if (shop.status === VerificationStatus.PENDING) {
    return (
      <div className="pending-container">
        <div className="pending-box pop-border pop-shadow">
          <div className="pending-top-bar"></div>

          <div className="pending-icon-box pop-border pop-shadow animate-bounce">
            <i className="fa-solid fa-hourglass-half"></i>
          </div>

          <div className="pending-text-stack">
            <h1 className="pending-title">
              WE'RE <span className="pending-title-highlight">VETTING</span> YOU!
            </h1>
            <p className="pending-subtitle">
              Our admins are checking your legal docs. Hang tight, we'll blast your access open soon!
            </p>
          </div>

          <div className="pending-status-grid">
            <div className="pending-status-box pop-border">
              <i className="fa-solid fa-fingerprint pending-status-icon"></i>
              <p className="pending-status-label">IDENTITY</p>
              <p className="pending-status-value">IN PROGRESS</p>
            </div>
            <div className="pending-status-box pop-border">
              <i className="fa-solid fa-location-dot pending-status-icon"></i>
              <p className="pending-status-label">LOCATION</p>
              <p className="pending-status-value">PENDING</p>
            </div>
          </div>

          <div className="pending-tip-box">
            <p className="pending-tip">PRO TIP: ENSURE YOUR GST NUMBER IS LEGIT TO SPEED UP APPROVAL.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header pop-border pop-shadow">
        <div className="dashboard-header-text">
          <h1 className="dashboard-title">COMMAND CENTER</h1>
          <p className="dashboard-subtitle">Partner: {shop.name}</p>
        </div>
        <button
          onClick={() => setIsFormOpen(true)}
          className="btn-new-campaign pop-border pop-shadow transition-pop"
        >
          + NEW CAMPAIGN
        </button>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-sidebar">
          <section className="dashboard-panel pop-border pop-shadow">
            <h3 className="panel-title">IDENTITY</h3>
            <div>
              <div className="identity-block identity-block-cyan pop-border">
                <p className="identity-label">REGISTRATION</p>
                <p className="identity-value">{shop.gstNumber}</p>
              </div>
              <div className="identity-block identity-block-fuchsia pop-border">
                <p className="identity-label">HOTLINE</p>
                <p className="identity-value">{shop.contact}</p>
              </div>
              <button className="btn-edit-profile pop-border pop-shadow-sm transition-pop">
                EDIT PROFILE
              </button>
            </div>
          </section>

          <section className="hype-panel pop-border pop-shadow">
            <h3 className="hype-title">HYPE METRICS</h3>
            <div className="hype-grid">
              <div className="hype-block pop-border">
                <p className="hype-value">2.4K</p>
                <p className="hype-label hype-label-cyan">VIEWS</p>
              </div>
              <div className="hype-block pop-border">
                <p className="hype-value">89</p>
                <p className="hype-label hype-label-fuchsia">CLICKS</p>
              </div>
            </div>
          </section>
        </div>

        <div className="dashboard-main">
          <section>
            <h3 className="panel-title" style={{ marginBottom: '1.5rem', fontStyle: 'normal' }}>ACTIVE CAMPAIGNS</h3>
            {offers.length > 0 ? (
              <div className="campaign-list">
                {offers.map(offer => (
                  <div key={offer.id} className="campaign-card pop-border hover:pop-shadow transition-pop">
                    <div className="campaign-info-wrapper">
                      <div className="campaign-image-box pop-border">
                        <img src={offer.imageUrl} className="campaign-image" alt="" />
                      </div>
                      <div className="campaign-info">
                        <h4 className="campaign-title-text">{offer.title}</h4>
                        <div className="campaign-meta">
                          <span>{new Date(offer.endDate).toLocaleDateString()}</span>
                          <span className="campaign-meta-rose">{offer.discountValue} OFF</span>
                        </div>
                      </div>
                    </div>
                    <div className="campaign-actions">
                      <button className="btn-campaign-action btn-campaign-action-edit pop-border transition-pop">
                        <i className="fa-solid fa-chart-line"></i>
                      </button>
                      <button
                        onClick={() => onDeleteOffer(offer.id)}
                        className="btn-campaign-action btn-campaign-action-del pop-border transition-pop"
                      >
                        <i className="fa-solid fa-trash"></i>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-campaigns pop-border pop-shadow">
                <p className="empty-campaigns-text">NO ACTIVE CAMPAIGNS.</p>
                <button onClick={() => setIsFormOpen(true)} className="btn-create-link text-xs">CREATE ONE NOW</button>
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Offer Form Modal */}
      {isFormOpen && (
        <div className="form-modal-overlay">
          <div className="form-modal-content pop-border pop-shadow">
            <div className="form-modal-header">
              <h2 className="form-modal-title">NEW CAMPAIGN</h2>
              <button onClick={() => setIsFormOpen(false)} className="btn-close-modal pop-border transition-pop">
                <i className="fa-solid fa-xmark text-xl"></i>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="form-body">
              <div className="form-grid">
                <div className="form-col">
                  <div className="form-group-flex">
                    <div className="form-label-header">
                      <label className="form-label">OFFER TITLE</label>
                      <button
                        type="button"
                        onClick={handleAiGenerate}
                        disabled={isGenerating}
                        className="btn-ai-magic pop-border pop-shadow-sm"
                      >
                        {isGenerating ? '...' : '✨ AI MAGIC'}
                      </button>
                    </div>
                    <input required type="text" value={newOffer.title} onChange={e => setNewOffer({ ...newOffer, title: e.target.value })} placeholder="BOGO MANIA!" className="form-input-box pop-border" />
                  </div>

                  <div className="form-group-flex">
                    <label className="form-label">DISCOUNT LABEL</label>
                    <input required type="text" value={newOffer.discountValue} onChange={e => setNewOffer({ ...newOffer, discountValue: e.target.value })} placeholder="50% OFF" className="form-input-box pop-border text-sm" />
                  </div>

                  <div className="form-group-flex">
                    <label className="form-label">DESCRIPTION</label>
                    <textarea required rows={2} value={newOffer.description} onChange={e => setNewOffer({ ...newOffer, description: e.target.value })} className="form-textarea-box pop-border"></textarea>
                  </div>
                </div>

                <div className="form-col">
                  <div className="form-group-flex">
                    <label className="form-label">OFFER POSTER</label>
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="form-file-drop pop-border"
                    >
                      {newOffer.imageUrl ? (
                        <img src={newOffer.imageUrl} className="w-full h-full object-cover" alt="Preview" />
                      ) : (
                        <>
                          <i className="fa-solid fa-cloud-arrow-up form-file-icon"></i>
                          <p className="form-file-text">Upload Poster</p>
                        </>
                      )}
                      <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
                    </div>
                  </div>

                  <div className="form-date-grid">
                    <div className="form-group-flex">
                      <label className="form-label">START</label>
                      <input required type="date" value={newOffer.startDate} onChange={e => setNewOffer({ ...newOffer, startDate: e.target.value })} className="form-date-input pop-border" />
                    </div>
                    <div className="form-group-flex">
                      <label className="form-label">END</label>
                      <input required type="date" value={newOffer.endDate} onChange={e => setNewOffer({ ...newOffer, endDate: e.target.value })} className="form-date-input pop-border" />
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="btn-submit-campaign pop-border pop-shadow transition-pop"
              >
                BLAST TO CALENDAR
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShopDashboard;
