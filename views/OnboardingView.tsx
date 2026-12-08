
import React, { useState } from 'react';
import { City, Category, Shop, User } from '../types';

interface OnboardingViewProps {
  cities: City[];
  categories: Category[];
  onSubmit: (data: Partial<Shop>, auth: Partial<User>) => void;
  onCancel: () => void;
}

const OnboardingView: React.FC<OnboardingViewProps> = ({ cities, categories, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<Partial<Shop>>({
    ownerLegalName: '',
    ownerAadhaar: '',
    name: '',
    cityId: cities[0]?.id || '',
    categoryId: categories[0]?.id || '',
    address: '',
    gstNumber: '',
    registrationDocUrl: '',
    googleMapsUrl: '',
    contact: '',
    website: '',
    socials: { instagram: '', facebook: '' }
  });

  const [authData, setAuthData] = useState<Partial<User>>({
    email: '',
    password: ''
  });

  const [step, setStep] = useState(1);

  const handleNext = () => {
    window.scrollTo(0, 0);
    setStep(prev => prev + 1);
  };
  const handlePrev = () => {
    window.scrollTo(0, 0);
    setStep(prev => prev - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData, authData);
  };

  return (
    <div className="onboarding-container">
      <div className="onboarding-header">
        <div className="onboarding-title-box pop-shadow">
          <h1 className="onboarding-title">BECOME A PARTNER</h1>
        </div>
        <p className="onboarding-step-text">Step {step} of 5</p>
      </div>

      <div className="onboarding-card pop-border pop-shadow">
        {/* Progress Bar */}
        <div className="progress-bar-bg">
          <div
            className="progress-bar-fill"
            style={{ width: `${(step / 5) * 100}%` }}
          >
            <span className="progress-bar-text">{Math.round((step / 5) * 100)}%</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="onboarding-form">
          {step === 1 && (
            <div className="step-container">
              <div className="step-header">
                <span className="step-number step-number-cyan">01</span>
                <h2 className="step-title">IDENTITY</h2>
              </div>
              <div>
                <div className="form-group-spaced">
                  <label className="form-label-tracking">LEGAL NAME (AS PER AADHAAR)</label>
                  <input required type="text" value={formData.ownerLegalName} onChange={e => setFormData({ ...formData, ownerLegalName: e.target.value })} className="form-input-box-lg pop-border" placeholder="RAJESH KUMAR" />
                </div>
                <div className="form-group-spaced">
                  <label className="form-label-tracking">AADHAAR NUMBER</label>
                  <input required type="text" maxLength={12} value={formData.ownerAadhaar} onChange={e => setFormData({ ...formData, ownerAadhaar: e.target.value })} className="form-input-box-md pop-border" placeholder="XXXX XXXX XXXX" />
                </div>
              </div>
              <button type="button" onClick={handleNext} className="btn-next-step pop-shadow">NEXT: BUSINESS INFO</button>
            </div>
          )}

          {step === 2 && (
            <div className="step-container">
              <div className="step-header">
                <span className="step-number step-number-yellow">02</span>
                <h2 className="step-title">BUSINESS</h2>
              </div>
              <div>
                <div className="form-group-spaced">
                  <label className="form-label-tracking">OFFICIAL SHOP NAME</label>
                  <input required type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="form-input-box-md pop-border" placeholder="THE POP CAFE" />
                </div>

                <div className="form-group-spaced">
                  <label className="form-label-tracking">SHOP CATEGORY</label>
                  <div className="category-grid">
                    {categories.map(cat => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setFormData({ ...formData, categoryId: cat.id })}
                        className={`category-btn-box ${formData.categoryId === cat.id
                            ? 'category-btn-box-active'
                            : 'category-btn-box-inactive'
                          }`}
                      >
                        <i className={`fa-solid ${cat.icon} onboarding-cat-icon`}></i>
                        <span className="onboarding-cat-text">{cat.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="form-label-tracking">GST NUMBER</label>
                    <input required type="text" value={formData.gstNumber} onChange={e => setFormData({ ...formData, gstNumber: e.target.value })} className="form-input-box-md pop-border" placeholder="24AAAAA0000A1Z5" />
                  </div>
                  <div>
                    <label className="form-label-tracking">REGISTRATION LINK</label>
                    <input required type="url" value={formData.registrationDocUrl} onChange={e => setFormData({ ...formData, registrationDocUrl: e.target.value })} className="form-input-box-sm pop-border" placeholder="HTTPS://DRIVE..." />
                  </div>
                </div>
              </div>
              <div className="step-actions">
                <button type="button" onClick={handlePrev} className="btn-prev-step">BACK</button>
                <button type="button" onClick={handleNext} className="btn-next-step pop-shadow">NEXT: LOCATION</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="step-container">
              <div className="step-header">
                <span className="step-number step-number-fuchsia">03</span>
                <h2 className="step-title">LOCATION</h2>
              </div>
              <div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 form-group-spaced">
                  <div>
                    <label className="form-label-tracking">MOBILE NUMBER</label>
                    <input required type="tel" value={formData.contact} onChange={e => setFormData({ ...formData, contact: e.target.value })} className="form-input-box-md pop-border" placeholder="+91 XXXX-XXXXXX" />
                  </div>
                  <div>
                    <label className="form-label-tracking">CITY</label>
                    <select
                      value={formData.cityId}
                      onChange={e => setFormData({ ...formData, cityId: e.target.value })}
                      className="form-input-box-md pop-border h-[54px] md:h-auto"
                    >
                      {cities.map(city => <option key={city.id} value={city.id}>{city.name.toUpperCase()}</option>)}
                    </select>
                  </div>
                </div>
                <div className="form-group-spaced">
                  <label className="form-label-tracking">GOOGLE MAPS URL</label>
                  <input required type="url" value={formData.googleMapsUrl} onChange={e => setFormData({ ...formData, googleMapsUrl: e.target.value })} className="form-input-box-sm pop-border" placeholder="HTTPS://MAPS.APP.GOO.GL/..." />
                </div>
                <div className="form-group-spaced">
                  <label className="form-label-tracking">FULL ADDRESS</label>
                  <textarea required rows={3} value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })} className="form-input-box-md pop-border" placeholder="STREET, AREA, PIN CODE..."></textarea>
                </div>
              </div>
              <div className="step-actions">
                <button type="button" onClick={handlePrev} className="btn-prev-step">BACK</button>
                <button type="button" onClick={handleNext} className="btn-next-step pop-shadow">NEXT: SOCIALS</button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="step-container">
              <div className="step-header">
                <span className="step-number step-number-black">04</span>
                <h2 className="step-title">SOCIALS</h2>
              </div>
              <div>
                <div className="form-group-spaced"><label className="form-label-tracking">INSTAGRAM</label><input type="text" value={formData.socials?.instagram} onChange={e => setFormData({ ...formData, socials: { ...formData.socials, instagram: e.target.value } })} className="form-input-box-md pop-border" placeholder="@USERNAME" /></div>
                <div className="form-group-spaced"><label className="form-label-tracking">FACEBOOK</label><input type="text" value={formData.socials?.facebook} onChange={e => setFormData({ ...formData, socials: { ...formData.socials, facebook: e.target.value } })} className="form-input-box-md pop-border" placeholder="PAGE NAME" /></div>
              </div>
              <div className="step-actions">
                <button type="button" onClick={handlePrev} className="btn-prev-step">BACK</button>
                <button type="button" onClick={handleNext} className="btn-next-step pop-shadow">NEXT: ACCOUNT</button>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="step-container">
              <div className="step-header">
                <span className="step-number step-number-rose">05</span>
                <h2 className="step-title">SECURE</h2>
              </div>
              <p className="font-bold text-slate-500 uppercase text-xs md:text-base">Login credentials for your partner dashboard.</p>
              <div>
                <div className="form-group-spaced">
                  <label className="form-label-tracking">LOGIN EMAIL</label>
                  <input required type="email" value={authData.email} onChange={e => setAuthData({ ...authData, email: e.target.value })} className="form-input-box-md pop-border" placeholder="NAME@EXAMPLE.COM" />
                </div>
                <div className="form-group-spaced">
                  <label className="form-label-tracking">PASSWORD</label>
                  <input required type="password" value={authData.password} onChange={e => setAuthData({ ...authData, password: e.target.value })} className="form-input-box-md pop-border" placeholder="••••••••" />
                </div>
              </div>
              <div className="secure-note">
                <p className="secure-note-text">SAVE THESE CREDENTIALS! YOU WILL NEED THEM ONCE APPROVED.</p>
              </div>
              <div className="step-actions">
                <button type="button" onClick={handlePrev} className="btn-prev-step">BACK</button>
                <button type="submit" className="btn-next-step pop-shadow" style={{ backgroundColor: "var(--black)", color: "var(--white)", transition: "all 0.2s" }} onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "var(--yellow-400)"; e.currentTarget.style.color = "var(--black)"; }} onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "var(--black)"; e.currentTarget.style.color = "var(--white)"; }}>COMPLETE</button>
              </div>
            </div>
          )}
        </form>

        <button type="button" onClick={onCancel} className="btn-close-onboarding">
          <i className="fa-solid fa-xmark text-xl md:text-2xl"></i>
        </button>
      </div>
    </div>
  );
};

export default OnboardingView;
