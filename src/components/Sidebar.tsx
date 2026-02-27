import React from 'react';

interface SidebarProps {
  isOpen: boolean;
  currentPage: string;
  onPageChange: (page: string) => void;
}

const menuItems = [
  { id: 'dashboard', icon: '📊', label: 'Главная' },
  { id: 'production', icon: '🏭', label: 'Производство', badge: 3 },
  { id: 'finance', icon: '💰', label: 'Финансы' },
  { id: 'personnel', icon: '👥', label: 'Кадры' },
  { id: 'qr', icon: '📱', label: 'QR Вход' },
];

const Sidebar: React.FC<SidebarProps> = ({ isOpen, currentPage, onPageChange }) => {
  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'open' : ''}`} onClick={() => onPageChange(currentPage)} />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">🧵 Швейная Фабрика</div>
          <div className="sidebar-subtitle">Цифровое управление</div>
        </div>
        <nav className="sidebar-content">
          <div className="sidebar-section">
            <div className="sidebar-section-title">Меню</div>
            {menuItems.map((item) => (
              <div
                key={item.id}
                className={`sidebar-item ${currentPage === item.id ? 'active' : ''}`}
                onClick={() => onPageChange(item.id)}
              >
                <span className="sidebar-item-icon">{item.icon}</span>
                <span className="sidebar-item-label">{item.label}</span>
                {item.badge && <span className="sidebar-item-badge">{item.badge}</span>}
              </div>
            ))}
          </div>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;