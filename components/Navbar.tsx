
import React from 'react';
import { User, UserRole } from '../types';

interface NavbarProps {
  user: User | null;
  onLogin: () => void;
  onLogout: () => void;
  onLogoClick: () => void;
  onDashboardClick: () => void;
  onAdminClick: () => void;
  onBecomeOwner: () => void;
}

const Navbar: React.FC<NavbarProps> = ({
  user, onLogin, onLogout, onLogoClick, onDashboardClick, onAdminClick, onBecomeOwner
}) => {
  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <div
          className="navbar-brand"
          onClick={onLogoClick}
        >
          <div className="navbar-logo pop-border pop-shadow transition-pop">
            <i className="fa-solid fa-bolt"></i>
          </div>
          <span className="navbar-title">
            Local<span className="navbar-title-highlight">Pop</span>
          </span>
        </div>

        <div className="navbar-actions">
          {!user ? (
            <>
              <button
                onClick={onBecomeOwner}
                className="btn-partner transition-pop"
              >
                Become a Partner
              </button>
              <button
                onClick={onLogin}
                className="btn-primary pop-border pop-shadow-sm transition-pop"
              >
                JOIN NOW
              </button>
            </>
          ) : (
            <div className="navbar-user-info">
              <div className="navbar-user-details">
                <p className="navbar-user-name">{user.name}</p>
                <p className="navbar-user-role">{user.role}</p>
              </div>
              <img
                src={user.avatar}
                className="navbar-avatar pop-border pop-shadow-sm"
                alt="Avatar"
              />
              <div className="navbar-icon-btns">
                {user.role === UserRole.SHOP_OWNER && (
                  <button onClick={onDashboardClick} className="btn-icon btn-icon-dashboard pop-border transition-pop" title="Dashboard">
                    <i className="fa-solid fa-gauge-high"></i>
                  </button>
                )}
                {user.role === UserRole.ADMIN && (
                  <button onClick={onAdminClick} className="btn-icon btn-icon-admin pop-border transition-pop" title="Admin">
                    <i className="fa-solid fa-shield-halved"></i>
                  </button>
                )}
                <button onClick={onLogout} className="btn-icon btn-icon-logout pop-border transition-pop" title="Sign Out">
                  <i className="fa-solid fa-power-off"></i>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
