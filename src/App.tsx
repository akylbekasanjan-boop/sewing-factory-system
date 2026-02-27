import React, { useState } from 'react';
import { AuthProvider, useAuth } from './components/AuthProvider';
import Dashboard from './pages/Dashboard';
import Production from './pages/Production';
import Finance from './pages/Finance';
import Personnel from './pages/Personnel';
import QRScanner from './pages/QRScanner';
import Login from './pages/Login';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import './styles/App.css';

type Page = 'dashboard' | 'production' | 'finance' | 'personnel' | 'qr';

function AppContent() {
  const { isAuthenticated, loading, user, logout } = useAuth();

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--background)',
        color: 'var(--text-primary)'
      }}>
        <div>Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Login />;
  }

  return (
    <AppInner user={user} onLogout={logout} />
  );
}

function AppInner({ user, onLogout }: { user: any; onLogout: () => void }) {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'production':
        return <Production />;
      case 'finance':
        return <Finance />;
      case 'personnel':
        return <Personnel />;
      case 'qr':
        return <QRScanner />;
      default:
        return <Dashboard />;
    }
  };

  const getPageTitle = () => {
    switch (currentPage) {
      case 'dashboard': return 'Главная';
      case 'production': return 'Производство';
      case 'finance': return 'Финансы';
      case 'personnel': return 'Кадры';
      case 'qr': return 'QR Сканер';
      default: return 'Главная';
    }
  };

  return (
    <div className="app">
      <Header 
        title={getPageTitle()} 
        onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        userName={user?.name}
        onLogout={onLogout}
      />
      <div className="app-content">
        <Sidebar 
          isOpen={sidebarOpen} 
          currentPage={currentPage}
          onPageChange={(page) => {
            setCurrentPage(page as Page);
            setSidebarOpen(false);
          }}
        />
        <main className={`main-content ${sidebarOpen ? 'sidebar-open' : ''}`}>
          {renderPage()}
        </main>
      </div>
      <nav className="bottom-nav">
        <button 
          className={`nav-btn ${currentPage === 'dashboard' ? 'active' : ''}`}
          onClick={() => setCurrentPage('dashboard')}
        >
          <span className="nav-icon">📊</span>
          <span className="nav-label">Главная</span>
        </button>
        <button 
          className={`nav-btn ${currentPage === 'production' ? 'active' : ''}`}
          onClick={() => setCurrentPage('production')}
        >
          <span className="nav-icon">🏭</span>
          <span className="nav-label">Производство</span>
        </button>
        <button 
          className={`nav-btn ${currentPage === 'finance' ? 'active' : ''}`}
          onClick={() => setCurrentPage('finance')}
        >
          <span className="nav-icon">💰</span>
          <span className="nav-label">Финансы</span>
        </button>
        <button 
          className={`nav-btn ${currentPage === 'personnel' ? 'active' : ''}`}
          onClick={() => setCurrentPage('personnel')}
        >
          <span className="nav-icon">👥</span>
          <span className="nav-label">Кадры</span>
        </button>
        <button 
          className={`nav-btn ${currentPage === 'qr' ? 'active' : ''}`}
          onClick={() => setCurrentPage('qr')}
        >
          <span className="nav-icon">📱</span>
          <span className="nav-label">Вход</span>
        </button>
      </nav>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}