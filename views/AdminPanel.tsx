
import React from 'react';
import { Shop, VerificationStatus } from '../types';

interface AdminPanelProps {
  shops: Shop[];
  onVerify: (shopId: string, status: VerificationStatus) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ shops, onVerify }) => {
  const pendingShops = shops.filter(s => s.status === VerificationStatus.PENDING);
  const activeShops = shops.filter(s => s.status === VerificationStatus.VERIFIED);

  return (
    <div className="admin-container">
      <div className="admin-header pop-border pop-shadow">
        <div className="admin-header-text">
          <h1 className="admin-title">ADMIN SUPREMACY</h1>
          <p className="admin-subtitle">Vetting the next generation of local leaders.</p>
        </div>
        <div className="admin-nav pop-border">
          <button className="btn-admin-nav btn-admin-nav-active pop-border">SHOPS</button>
          <button className="btn-admin-nav">USERS</button>
          <button className="btn-admin-nav">LOGS</button>
        </div>
      </div>

      <section className="admin-section">
        <h3 className="admin-section-header">
          <span className="admin-section-icon pop-border">
            <i className="fa-solid fa-shield-check"></i>
          </span>
          VERIFICATION QUEUE ({pendingShops.length})
        </h3>

        {pendingShops.length > 0 ? (
          <div className="queue-list">
            {pendingShops.map(shop => (
              <div key={shop.id} className="queue-card pop-border pop-shadow">
                <div className="queue-header">
                  <div>
                    <p className="queue-shop-label">SHOP NAME</p>
                    <h4 className="queue-shop-name">{shop.name}</h4>
                  </div>
                  <div className="queue-actions">
                    <button
                      onClick={() => onVerify(shop.id, VerificationStatus.VERIFIED)}
                      className="btn-approve pop-border pop-shadow-sm transition-pop"
                    >
                      APPROVE
                    </button>
                    <button
                      onClick={() => onVerify(shop.id, VerificationStatus.REJECTED)}
                      className="btn-reject pop-border pop-shadow-sm transition-pop"
                    >
                      REJECT
                    </button>
                  </div>
                </div>

                <div className="queue-details-grid">
                  <div className="detail-col">
                    <h5 className="detail-title detail-title-fuchsia">01 IDENTITY</h5>
                    <div className="detail-item">
                      <p className="detail-label">LEGAL OWNER</p>
                      <p className="detail-value">{shop.ownerLegalName}</p>
                    </div>
                    <div className="detail-item">
                      <p className="detail-label">AADHAAR</p>
                      <p className="detail-value detail-value-normal tracking-widest">{shop.ownerAadhaar}</p>
                    </div>
                  </div>

                  <div className="detail-col">
                    <h5 className="detail-title detail-title-cyan">02 LEGAL DOCS</h5>
                    <div className="detail-item">
                      <p className="detail-label">GST NUMBER</p>
                      <p className="detail-value">{shop.gstNumber}</p>
                    </div>
                    <div className="detail-item">
                      <p className="detail-label">REGISTRATION</p>
                      {shop.registrationDocUrl ? (
                        <a href={shop.registrationDocUrl} target="_blank" className="detail-link detail-link-cyan">
                          VIEW DOCUMENT <i className="fa-solid fa-external-link text-[10px]"></i>
                        </a>
                      ) : (
                        <p className="detail-error">NO DOC LINK</p>
                      )}
                    </div>
                  </div>

                  <div className="detail-col">
                    <h5 className="detail-title detail-title-orange">03 LOCATION</h5>
                    <div className="detail-item">
                      <p className="detail-label">PHONE</p>
                      <p className="detail-value">{shop.contact}</p>
                    </div>
                    <div className="detail-item">
                      <p className="detail-label">MAPS LINK</p>
                      {shop.googleMapsUrl ? (
                        <a href={shop.googleMapsUrl} target="_blank" className="detail-link detail-link-orange">
                          OPEN GOOGLE MAPS <i className="fa-solid fa-map-location-dot text-[10px]"></i>
                        </a>
                      ) : (
                        <p className="detail-error">NO MAPS LINK</p>
                      )}
                    </div>
                    <div className="detail-item">
                      <p className="detail-label">ADDRESS</p>
                      <p className="detail-value-normal">{shop.address}</p>
                    </div>
                  </div>

                  <div className="detail-col">
                    <h5 className="detail-title detail-title-indigo">04 SOCIALS</h5>
                    <div className="detail-item">
                      <p className="detail-label">INSTAGRAM</p>
                      <p className="detail-value">@{shop.socials?.instagram || 'N/A'}</p>
                    </div>
                    <div className="detail-item">
                      <p className="detail-label">FACEBOOK</p>
                      <p className="detail-value">{shop.socials?.facebook || 'N/A'}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-queue pop-border pop-shadow">
            <i className="fa-solid fa-check-double empty-queue-icon"></i>
            <h4 className="empty-queue-title">ALL PARTNERS VETTED</h4>
            <p className="empty-queue-subtitle">The queue is empty. Good job, Admin.</p>
          </div>
        )}
      </section>

      <section className="admin-section">
        <h3 className="admin-section-header">VERIFIED PARTNERS</h3>
        <div className="verified-grid">
          {activeShops.map(shop => (
            <div key={shop.id} className="verified-card pop-border hover:pop-shadow transition-pop">
              <div className="verified-info">
                <div className="verified-icon pop-border">
                  <i className="fa-solid fa-store"></i>
                </div>
                <div>
                  <h4 className="verified-name">{shop.name}</h4>
                  <p className="verified-city">{shop.cityId}</p>
                </div>
              </div>
              <button
                onClick={() => onVerify(shop.id, VerificationStatus.PENDING)}
                className="btn-revoke pop-border transition-pop"
                title="Revoke Verification"
              >
                <i className="fa-solid fa-ban"></i>
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AdminPanel;
