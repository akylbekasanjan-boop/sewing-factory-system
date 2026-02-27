import React, { useState } from 'react';
import { useAuth } from '../components/AuthProvider';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const success = await login(email, password);
    
    if (!success) {
      setError('Неверный email или пароль');
    }
    
    setLoading(false);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      background: 'var(--background)'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '400px'
      }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>🧵</div>
          <h1 style={{ 
            fontSize: 28, 
            fontWeight: 700, 
            marginBottom: 8,
            background: 'var(--gradient-primary)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Система управления
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>
            Швейная фабрика
          </p>
        </div>

        <div className="card" style={{ padding: '32px 24px' }}>
          <h2 style={{ 
            fontSize: 20, 
            fontWeight: 600, 
            marginBottom: 24, 
            color: 'white' 
          }}>
            Вход в систему
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@factory.kz"
                required
                autoFocus
              />
            </div>

            <div className="form-group">
              <label className="form-label">Пароль</label>
              <input
                type="password"
                className="form-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>

            {error && (
              <div style={{
                padding: '12px',
                background: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                borderRadius: '8px',
                color: '#ef4444',
                fontSize: 13,
                marginBottom: '20px',
                textAlign: 'center'
              }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', padding: '14px' }}
              disabled={loading}
            >
              {loading ? '⏳ Вход...' : '🚀 Войти'}
            </button>
          </form>

          <div style={{ marginTop: 24, padding: '16px', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '12px' }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--primary-light)', marginBottom: 8 }}>
              Тестовые аккаунты:
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 4 }}>
              📧 Директор: admin@factory.kz / admin
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 4 }}>
              📧 Менеджер: manager@factory.kz / manager
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
              📧 Мастер: worker@factory.kz / worker
            </div>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: 20, color: 'var(--text-secondary)', fontSize: 12 }}>
          © 2024 Швейная фабрика. Все права защищены.
        </div>
      </div>
    </div>
  );
};

export default Login;