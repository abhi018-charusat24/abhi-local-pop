
import React, { useState } from 'react';
import { UserRole } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRole: (role: UserRole) => void;
  onPartnerLogin: (email: string, pass: string) => Promise<void>;
  onPartnerRegister: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onSelectRole, onPartnerLogin, onPartnerRegister }) => {
  const [mode, setMode] = useState<'selection' | 'partner-login'>('selection');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handlePartnerLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      await onPartnerLogin(email, password);
    } catch (err: any) {
      setError(err.message || 'Invalid credentials');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content pop-border pop-shadow">
        <div className="modal-header">
          <h2 className="modal-title">
            {mode === 'partner-login' ? 'PARTNER PORTAL' : 'IDENTITY CHECK'}
          </h2>
          <button onClick={onClose} className="btn-close">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="modal-body">
          {mode === 'selection' ? (
            <div>
              <p className="modal-subtitle">Choose your portal to enter the pop universe.</p>

              <div className="role-grid">
                <button
                  onClick={() => onSelectRole(UserRole.USER)}
                  className="role-btn pop-border"
                >
                  <div className="role-btn-content">
                    <div className="role-icon-box role-icon-cyan pop-border transition-pop">
                      <i className="fa-solid fa-user"></i>
                    </div>
                    <div className="role-text">
                      <p className="role-name">I'M A SAVER</p>
                      <p className="role-desc">Instant browse mode</p>
                    </div>
                  </div>
                  <i className="fa-solid fa-arrow-right role-arrow"></i>
                </button>

                <button
                  onClick={() => setMode('partner-login')}
                  className="role-btn role-btn-fuchsia pop-border"
                >
                  <div className="role-btn-content">
                    <div className="role-icon-box role-icon-fuchsia pop-border transition-pop">
                      <i className="fa-solid fa-store"></i>
                    </div>
                    <div className="role-text">
                      <p className="role-name">I'M A SHOP OWNER</p>
                      <p className="role-desc">Manage your shop & offers</p>
                    </div>
                  </div>
                  <i className="fa-solid fa-arrow-right role-arrow"></i>
                </button>

                <button
                  onClick={() => onSelectRole(UserRole.ADMIN)}
                  className="role-btn role-btn-yellow pop-border"
                >
                  <div className="role-btn-content">
                    <div className="role-icon-box role-icon-yellow pop-border transition-pop">
                      <i className="fa-solid fa-shield-halved"></i>
                    </div>
                    <div className="role-text">
                      <p className="role-name">I'M AN ADMIN</p>
                      <p className="role-desc">System vetting portal</p>
                    </div>
                  </div>
                  <i className="fa-solid fa-arrow-right role-arrow"></i>
                </button>
              </div>
            </div>
          ) : (
            <div className="login-form">
              <form onSubmit={handlePartnerLoginSubmit}>
                <p className="modal-subtitle" style={{ marginBottom: '2rem' }}>Enter your shop owner credentials.</p>

                <div>
                  <div className="form-group">
                    <label>EMAIL ADDRESS</label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="form-input pop-border"
                      placeholder="owner@yourshop.com"
                    />
                  </div>

                  <div className="form-group">
                    <label>PASSWORD</label>
                    <input
                      required
                      type="password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      className="form-input pop-border"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                {error && (
                  <div className="error-msg" style={{ marginTop: '1rem', marginBottom: '1rem' }}>
                    <i className="fa-solid fa-triangle-exclamation" style={{ marginRight: '0.5rem' }}></i> {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-submit pop-border pop-shadow"
                  style={{ marginTop: '1.5rem' }}
                >
                  {isLoading ? 'VERIFYING ACCESS...' : 'LAUNCH DASHBOARD'}
                </button>

                <div className="auth-footer">
                  <button
                    type="button"
                    onClick={onPartnerRegister}
                    className="btn-register-link pop-border"
                  >
                    DON'T HAVE AN ACCOUNT? REGISTER SHOP
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('selection')}
                    className="btn-back"
                  >
                    <i className="fa-solid fa-arrow-left" style={{ marginRight: '0.5rem' }}></i> Back to selection
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
