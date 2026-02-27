import React, { useState, useEffect, useRef } from 'react';
import { Html5Qrcode } from 'html5-qrcode';

const employees = [
  { id: 'EMP001', name: 'Алексеев А.А.', position: 'Швея', team: 'Бригада №1', qr: 'QR-EMP001' },
  { id: 'EMP002', name: 'Петров В.С.', position: 'Швея', team: 'Бригада №2', qr: 'QR-EMP002' },
  { id: 'EMP003', name: 'Сидоров И.П.', position: 'Бригадир', team: 'Бригада №3', qr: 'QR-EMP003' },
  { id: 'EMP004', name: 'Козлова Е.В.', position: 'Швея', team: 'Бригада №4', qr: 'QR-EMP004' },
  { id: 'EMP005', name: 'Михайлов Д.О.', position: 'Раскройщик', team: 'Цех раскроя', qr: 'QR-EMP005' },
];

interface AttendanceEntry {
  time: string;
  name: string;
  action: 'Приход' | 'Уход';
  team: string;
  date: string;
}

const QRScanner: React.FC = () => {
  const [scanning, setScanning] = useState(false);
  const [manualInput, setManualInput] = useState('');
  const [lastScanned, setLastScanned] = useState<{ success: boolean; message: string; employee?: typeof employees[0] } | null>(null);
  const [todayCount, setTodayCount] = useState(45);
  const [lateCount, setLateCount] = useState(3);
  const [recentEntries, setRecentEntries] = useState<{ time: string; name: string; action: string; team: string }[]>([
    { time: '08:45', name: 'Сидоров И.П.', action: 'Приход', team: 'Бригада №3' },
    { time: '08:42', name: 'Козлова Е.В.', action: 'Приход', team: 'Бригада №4' },
    { time: '08:38', name: 'Алексеев А.А.', action: 'Приход', team: 'Бригада №1' },
    { time: '08:35', name: 'Петров В.С.', action: 'Приход', team: 'Бригада №2' },
    { time: '08:30', name: 'Михайлов Д.О.', action: 'Приход', team: 'Цех раскроя' },
  ]);

  const scannerRef = useRef<Html5Qrcode | null>(null);

  const handleScan = (code: string) => {
    setScanning(false);
    stopScanner();
    const employee = employees.find(e => e.qr === code || e.id === code);
    
    const currentTime = new Date();
    const timeString = currentTime.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    
    if (employee) {
      const isLate = currentTime.getHours() > 9 || (currentTime.getHours() === 9 && currentTime.getMinutes() > 0);
      
      if (isLate) {
        setLateCount(prev => prev + 1);
      }

      const newEntry = {
        time: timeString,
        name: employee.name,
        action: 'Приход',
        team: employee.team
      };

      setRecentEntries(prev => [newEntry, ...prev].slice(0, 20));
      setLastScanned({
        success: true,
        message: isLate ? 'Зафиксировано (опоздание)' : 'Успешно!',
        employee
      });
      setTodayCount(prev => prev + 1);
    } else {
      setLastScanned({
        success: false,
        message: 'Сотрудник не найден'
      });
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (manualInput.trim()) {
      handleScan(manualInput.trim());
      setManualInput('');
    }
  };

  const startScanner = async () => {
    try {
      setScanning(true);
      scannerRef.current = new Html5Qrcode('qr-reader');
      
      await scannerRef.current.start(
        { facingMode: 'environment' },
        {
          fps: 10,
          qrbox: { width: 250, height: 250 }
        },
        (decodedText) => {
          handleScan(decodedText);
        },
        (errorMessage) => {
          // Ignore scan errors
        }
      );
    } catch (err) {
      console.error('Error starting scanner:', err);
      setScanning(false);
      setLastScanned({
        success: false,
        message: 'Ошибка доступа к камере. Используйте ручной ввод.'
      });
    }
  };

  const stopScanner = async () => {
    if (scannerRef.current && scannerRef.current.isScanning) {
      await scannerRef.current.stop();
      scannerRef.current.clear();
    }
  };

  useEffect(() => {
    return () => {
      stopScanner();
    };
  }, []);

  return (
    <div className="fade-in">
      {/* QR Scanner Area */}
      <div className="card" style={{ textAlign: 'center', padding: scanning ? 0 : 32 }}>
        {!scanning ? (
          <>
            <div className="qr-icon">📱</div>
            <div className="qr-title">Сканирование QR-кода</div>
            <div className="qr-desc">
              Наведите камеру на QR-код сотрудника<br />
              или введите код вручную
            </div>

            <button className="qr-button" onClick={startScanner}>
              📷 Начать сканирование
            </button>
          </>
        ) : (
          <div style={{ position: 'relative', padding: 0 }}>
            <div id="qr-reader" style={{ width: '100%' }}></div>
            <button
              onClick={() => {
                setScanning(false);
                stopScanner();
              }}
              style={{
                position: 'absolute',
                top: 16,
                right: 16,
                padding: '8px 16px',
                background: 'rgba(0,0,0,0.7)',
                color: 'white',
                border: 'none',
                borderRadius: 8,
                fontWeight: 600,
                cursor: 'pointer',
                zIndex: 100
              }}
            >
              ✕ Закрыть
            </button>
            <div style={{ 
              padding: '16px', 
              background: 'rgba(0,0,0,0.8)',
              color: 'white',
              fontSize: 14,
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0
            }}>
              📍 Наведите камеру на QR-код сотрудника
            </div>
          </div>
        )}

        {/* Manual Input - always visible */}
        {!scanning && (
          <form onSubmit={handleManualSubmit} style={{ marginTop: 20 }}>
            <div style={{ fontSize: 13, color: '#6b7280', marginBottom: 8 }}>Или введите ID вручную:</div>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="text"
                value={manualInput}
                onChange={(e) => setManualInput(e.target.value)}
                placeholder="Например: EMP001"
                style={{
                  flex: 1,
                  padding: '12px 16px',
                  borderRadius: 8,
                  border: '1px solid #374151',
                  background: '#1f2937',
                  color: 'white',
                  fontSize: 14,
                  outline: 'none'
                }}
              />
              <button 
                type="submit"
                style={{
                  padding: '12px 20px',
                  background: '#6366f1',
                  color: 'white',
                  border: 'none',
                  borderRadius: 8,
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                Проверить
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Scan Result */}
      {lastScanned && (
        <div 
          className="card" 
          style={{ 
            background: lastScanned.success ? 'linear-gradient(135deg, #00c853 0%, #00e676 100%)' : 'linear-gradient(135deg, #ff1744 0%, #ff5252 100%)',
            color: 'white',
            textAlign: 'center',
            animation: 'fadeIn 0.3s ease'
          }}
        >
          <div style={{ fontSize: 48, marginBottom: 12 }}>{lastScanned.success ? '✅' : '❌'}</div>
          <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>{lastScanned.message}</div>
          {lastScanned.employee && (
            <div>
              <div style={{ fontSize: 18, fontWeight: 600 }}>{lastScanned.employee.name}</div>
              <div style={{ fontSize: 14, opacity: 0.9 }}>{lastScanned.employee.position} • {lastScanned.employee.team}</div>
            </div>
          )}
        </div>
      )}

      {/* Today's Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Пришло сегодня</div>
          <div className="stat-value">{todayCount}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Опоздавших</div>
          <div className="stat-value" style={{ color: lateCount > 0 ? '#ff1744' : '#00c853' }}>{lateCount}</div>
        </div>
      </div>

      {/* Recent Entries */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">📅 Последние посещения</span>
          <span className="badge badge-success" style={{ fontSize: 11 }}>Сегодня</span>
        </div>
        {recentEntries.length === 0 ? (
          <div style={{ 
            padding: 40, 
            textAlign: 'center', 
            color: '#6b7280',
            fontSize: 14 
          }}>
            👤 Нет записей за сегодня
          </div>
        ) : (
          recentEntries.map((entry, index) => (
            <div 
              key={index} 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                padding: '12px 0',
                borderBottom: index < recentEntries.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                animation: entry.action === 'Приход' ? 'fadeIn 0.3s ease' : 'none'
              }}
            >
              <div style={{ 
                width: 40, 
                height: 40, 
                borderRadius: '50%', 
                background: entry.action === 'Приход' ? 'rgba(34, 197, 94, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 12,
                fontSize: 18
              }}>
                {entry.action === 'Приход' ? '✓' : '←'}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14, color: 'white' }}>{entry.name}</div>
                <div style={{ fontSize: 12, color: '#6b7280' }}>{entry.team}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: 'white' }}>{entry.time}</div>
                <div style={{ fontSize: 11, color: entry.action === 'Приход' ? '#22c55e' : '#ef4444' }}>{entry.action}</div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Auto-generated Timesheet */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">📋 Авто-табель</span>
          <span className="badge badge-success">Обновлён</span>
        </div>
        <div style={{ fontSize: 13, color: '#6b7280', marginBottom: 12 }}>
          Автоматическое формирование на основе сканирований
        </div>
        <div className="finance-row">
          <span>Явка сегодня</span>
          <span className="finance-value">{todayCount}/48</span>
        </div>
        <div className="finance-row">
          <span>Опоздания</span>
          <span className="finance-value" style={{ color: lateCount > 0 ? '#ff1744' : '#00c853' }}>{lateCount}</span>
        </div>
        <div className="finance-row">
          <span>Отсутствуют</span>
          <span className="finance-value">3</span>
        </div>
      </div>
    </div>
  );
};

export default QRScanner;