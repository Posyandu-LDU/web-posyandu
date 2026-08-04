import React from 'react';
import logoHeader from '../../assets/images/common/logo-header.jpeg';
import userAvatar from '../../assets/images/common/kristin-cooper.jpeg';

export default function Header({ activePage = 'beranda', onNavigate, onDarurat }) {
  const handleClick = (e, pageId) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(pageId);
    } else {
      window.location.hash = pageId;
    }
  };

  return (
    <header className="header-navbar">
      <div className="header-content">
        {/* Brand */}
        <div className="header-brand" onClick={(e) => handleClick(e, 'beranda')} style={{ cursor: 'pointer' }}>
          <img src={logoHeader} alt="Logo Posyandu" className="header-logo" />
          <div>
            <div className="brand-title">Posyandu LDU</div>
            <div className="brand-subtitle">Layanan Masyarakat</div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="header-nav">
          <a
            href="#beranda"
            className={`nav-item ${activePage === 'beranda' ? 'active' : ''}`}
            onClick={(e) => handleClick(e, 'beranda')}
          >
            Beranda
          </a>
          <a
            href="#profil"
            className={`nav-item ${activePage === 'profil' ? 'active' : ''}`}
            onClick={(e) => handleClick(e, 'profil')}
          >
            Profil Posyandu
          </a>
          <a
            href="#artikel"
            className={`nav-item ${activePage === 'artikel' ? 'active' : ''}`}
            onClick={(e) => handleClick(e, 'artikel')}
          >
            Artikel Kesehatan
          </a>
          <a
            href="#jadwal"
            className={`nav-item ${activePage === 'jadwal' ? 'active' : ''}`}
            onClick={(e) => handleClick(e, 'jadwal')}
          >
            Jadwal Kegiatan
          </a>
          <a
            href="#kalkulator"
            className={`nav-item ${activePage === 'kalkulator' ? 'active' : ''}`}
            onClick={(e) => handleClick(e, 'kalkulator')}
          >
            Kalkulator
          </a>
        </nav>

        {/* Actions */}
        <div className="header-actions">
          {/* Search */}
          <div className="search-box">
            <svg className="search-icon" viewBox="0 0 15 15" fill="none">
              <path
                d="M13.8333 15L8.5833 9.75C8.1667 10.0833 7.6875 10.3472 7.1458 10.5417 6.6042 10.7361 6.0278 10.8333 5.4167 10.8333 3.9028 10.8333 2.6215 10.309 1.5729 9.2604 0.5243 8.2118 0 6.9306 0 5.4167 0 3.9028 0.5243 2.6215 1.5729 1.5729 2.6215 0.5243 3.9028 0 5.4167 0 6.9306 0 8.2118 0.5243 9.2604 1.5729 10.309 2.6215 10.8333 3.9028 10.8333 5.4167 10.8333 6.0278 10.7361 6.6042 10.5417 7.1458 10.3472 7.6875 10.0833 8.1667 9.75 8.5833L15 13.8333 13.8333 15 V 15 M 5.4167 9.1667C6.4583 9.1667 7.3438 8.8021 8.0729 8.0729 8.8021 7.3438 9.1667 6.4583 9.1667 5.4167 9.1667 4.375 8.8021 3.4896 8.0729 2.7604 7.3438 2.0313 6.4583 1.6667 5.4167 1.6667 4.375 1.6667 3.4896 2.0313 2.7604 2.7604 2.0313 3.4896 1.6667 4.375 1.6667 5.4167 1.6667 6.4583 2.0313 7.3438 2.7604 8.0729 3.4896 8.8021 4.375 9.1667 5.4167 9.1667 V 9.1667"
                fill="currentColor"
              />
            </svg>
            <input type="text" className="search-input" placeholder="Cari..." />
          </div>

          {/* Notification Button */}
          <button className="notification-btn" aria-label="Notifikasi">
            <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
              <path
                d="M0 17V15H2V8C2 6.6167 2.4167 5.3875 3.25 4.3125 4.0833 3.2375 5.1667 2.5333 6.5 2.2V1.5C6.5 1.0833 6.6458 0.7292 6.9375 0.4375 7.2292 0.1458 7.5833 0 8 0 8.4167 0 8.7708 0.1458 9.0625 0.4375 9.3542 0.7292 9.5 1.0833 9.5 1.5V2.2C10.8333 2.5333 11.9167 3.2375 12.75 4.3125 13.5833 5.3875 14 6.6167 14 8V15H16V17H0V17M8 20C7.45 20 6.9792 19.8042 6.5875 19.4125 6.1958 19.0208 6 18.55 6 18H10C10 18.55 9.8042 19.0208 9.4125 19.4125 9.0208 19.8042 8.55 20 8 20V20M4 15H12V8C12 6.9 11.6083 5.9583 10.825 5.175 10.0417 4.3917 9.1 4 8 4 6.9 4 5.9583 4.3917 5.175 5.175 4.3917 5.9583 4 6.9 4 8V15"
                fill="currentColor"
              />
            </svg>
            <span className="notification-badge"></span>
          </button>

          {/* Emergency Button — triggers modal */}
          <button
            className="emergency-btn"
            onClick={onDarurat}
            aria-label="Kontak Darurat"
            id="btn-darurat"
          >
            <svg width="13" height="14" viewBox="0 0 13 14" fill="none">
              <path
                d="M5.175 13.5V9.0375L1.3125 11.2688 0 9 3.8625 6.75 0 4.5188 1.3125 2.25 5.175 4.4812V0H7.8V4.4812L11.6625 2.25 12.975 4.5188 9.1125 6.75 12.975 9 11.6625 11.2688 7.8 9.0375V13.5H5.175V13.5"
                fill="currentColor"
              />
            </svg>
            <span>Darurat</span>
          </button>

          {/* Sign In */}
          <button className="signin-btn" type="button" onClick={() => onNavigate && onNavigate('login')}>Masuk</button>

          {/* User Profile Avatar */}
          <div className="user-profile">
            <img src={userAvatar} alt="User Profile" className="user-avatar" />
          </div>
        </div>
      </div>
    </header>
  );
}
