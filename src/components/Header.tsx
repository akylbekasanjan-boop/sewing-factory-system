import React from 'react';

interface HeaderProps {
  title: string;
  onMenuClick: () => void;
  userName?: string;
  onLogout?: () => void;
}

const Header: React.FC<HeaderProps> = ({ title, onMenuClick, userName, onLogout }) => {
  const [showMenu, setShowMenu] = React.useState(false);

  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-btn" onClick={onMenuClick}>
          ☰
        </button>
        <h1 className="header-title">{title}</h1>
      </div>
      <div className="header-right">
        <button className="header-icon">🔔</button>
        <div style={{ position: 'relative' }}>
          <div
            className="user-avatar"
            onClick={() => setShowMenu(!showMenu)}
            style={{ cursor: 'pointer' }}
          >
            {userName?.charAt(0) || 'Д'}
          </div>
          {showMenu && (
            <div style={{
              position: 'absolute',
              top: '50px',
              right: '0',
              background: 'var(--surface)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '12px',
              padding: '8px',
              minWidth: '200px',
              boxShadow: 'var(--shadow-lg)',
              zIndex: 1001
            }}>
              <div style={{ padding: '8px 12px', fontSize: 13, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                {userName}
              </div>
              <button
                onClick={onLogout}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  background: 'transparent',
                  border: 'none',
                  color: '#ef4444',
                  fontSize: 14,
                  fontWeight: 500,
                  cursor: 'pointer',
                  textAlign: 'left',
                  borderRadius: '8px'
                }}
              >
                🚪 Выйти
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;