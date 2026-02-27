import { useState, useCallback } from 'react';
import { findQRCode, isQRCodeValid, QRCode } from '../data';

interface ScanResult {
  success: boolean;
  message: string;
  data?: QRCode;
}

export function useQRScanner() {
  const [scanning, setScanning] = useState(false);
  const [lastResult, setLastResult] = useState<ScanResult | null>(null);
  const [recentScans, setRecentScans] = useState<ScanResult[]>([]);

  const scanQRCode = useCallback((code: string): ScanResult => {
    const qrData = findQRCode(code);

    if (!qrData) {
      const result: ScanResult = {
        success: false,
        message: 'QR-код не найден в системе'
      };
      setLastResult(result);
      addRecentScan(result);
      return result;
    }

    // Customize message based on QR type
    let message = '';
    switch (qrData.type) {
      case 'employee':
        message = `Сотрудник: ${qrData.name}`;
        break;
      case 'order':
        message = `Заказ: ${qrData.name}`;
        break;
      case 'product':
        message = `Продукт: ${qrData.name}`;
        break;
      case 'material':
        message = `Материал: ${qrData.name}`;
        break;
      default:
        message = 'Успешно!';
    }

    const result: ScanResult = {
      success: true,
      message,
      data: qrData
    };

    setLastResult(result);
    addRecentScan(result);
    return result;
  }, []);

  const addRecentScan = (result: ScanResult) => {
    setRecentScans(prev => [result, ...prev].slice(0, 10));
  };

  const startScanning = () => {
    setScanning(true);
  };

  const stopScanning = () => {
    setScanning(false);
  };

  const clearLastResult = () => {
    setLastResult(null);
  };

  const clearHistory = () => {
    setRecentScans([]);
  };

  return {
    scanning,
    lastResult,
    recentScans,
    scanQRCode,
    startScanning,
    stopScanning,
    clearLastResult,
    clearHistory,
    isValidCode: isQRCodeValid
  };
}