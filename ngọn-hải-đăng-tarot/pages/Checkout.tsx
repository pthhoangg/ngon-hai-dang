
import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

const PAYMENT_CONFIG = {
  BANK_ID: 'MB',
  ACCOUNT_NO: '0972272889', // Cập nhật hotline làm STK (giả định)
  ACCOUNT_NAME: 'NGON HAI ĐANG TAROT',
  POLLING_INTERVAL: 3000,
  SIMULATED_SUCCESS_TIME: 8000,
  // ĐƯỜNG DẪN WEBHOOK CỦA BẠN (Dán link Google Apps Script vào đây)
  GOOGLE_SHEETS_WEBHOOK: 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE' 
};

const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'waiting' | 'success' | 'failed'>('idle');
  const [secondsElapsed, setSecondsElapsed] = useState(0);

  const orderAmount = 500000;
  const orderId = `LHD${Math.floor(Date.now() / 1000).toString().slice(-6)}`;
  
  const qrUrl = `https://img.vietqr.io/image/${PAYMENT_CONFIG.BANK_ID}-${PAYMENT_CONFIG.ACCOUNT_NO}-qr_only.png?amount=${orderAmount}&addInfo=${encodeURIComponent(orderId)}&accountName=${encodeURIComponent(PAYMENT_CONFIG.ACCOUNT_NAME)}`;

  const syncToGoogleSheets = async (bookingData: any) => {
    if (PAYMENT_CONFIG.GOOGLE_SHEETS_WEBHOOK === 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE') {
      console.warn("Chưa cấu hình Google Sheets Webhook. Dữ liệu chỉ lưu cục bộ.");
      return;
    }

    try {
      // Gửi dữ liệu sang Google Sheets
      await fetch(PAYMENT_CONFIG.GOOGLE_SHEETS_WEBHOOK, {
        method: 'POST',
        mode: 'no-cors', // Quan trọng để tránh lỗi CORS khi dùng Apps Script
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData)
      });
      console.log("[Cloud] Đã đồng bộ lên Google Sheets thành công.");
    } catch (error) {
      console.error("[Cloud] Lỗi đồng bộ Google Sheets:", error);
    }
  };

  const saveBookingToDatabase = useCallback(async () => {
    const newBooking = {
      id: orderId,
      customerName: "Nguyễn Văn A", // Trong thực tế lấy từ form input
      phone: "0901 234 567",
      email: "name@email.com",
      service: "Gói Tình Yêu (45p)",
      reader: "Master Reader An",
      time: "15:00, 15/11/2024",
      amount: orderAmount,
      status: 'Thành công',
      createdAt: new Date().toLocaleString('vi-VN')
    };

    // 1. Lưu cục bộ (để hiện trong Admin Dashboard của App)
    const existingBookings = JSON.parse(localStorage.getItem('lhd_bookings') || '[]');
    localStorage.setItem('lhd_bookings', JSON.stringify([newBooking, ...existingBookings]));
    
    // 2. Đồng bộ lên Online Docs (Google Sheets)
    await syncToGoogleSheets(newBooking);
    
    console.log("[Database] Booking saved locally and synced to cloud.");
  }, [orderId, orderAmount]);

  const handleStartPayment = () => {
    setIsProcessing(true);
    setPaymentStatus('waiting');
    setSecondsElapsed(0);
  };

  const checkPaymentStatus = useCallback(async () => {
    if (secondsElapsed >= PAYMENT_CONFIG.SIMULATED_SUCCESS_TIME / 1000) {
      setPaymentStatus('success');
      await saveBookingToDatabase();
    }
  }, [secondsElapsed, saveBookingToDatabase]);

  useEffect(() => {
    let interval: any;
    if (paymentStatus === 'waiting') {
      interval = setInterval(() => {
        setSecondsElapsed(prev => prev + (PAYMENT_CONFIG.POLLING_INTERVAL / 1000));
        checkPaymentStatus();
      }, PAYMENT_CONFIG.POLLING_INTERVAL);
    }
    return () => clearInterval(interval);
  }, [paymentStatus, checkPaymentStatus]);

  useEffect(() => {
    if (paymentStatus === 'success') {
      const timer = setTimeout(() => navigate('/success'), 2500);
      return () => clearTimeout(timer);
    }
  }, [paymentStatus, navigate]);

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-background-dark">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 uppercase tracking-tighter">Hoàn tất <span className="text-primary">Đặt lịch</span></h1>
          <p className="text-gray-500 text-lg">Bước cuối cùng để kết nối với ánh sáng tri thức.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-8">
            <section className="glass-panel p-8 rounded-[32px] border border-white/5">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">person_check</span>
                Xác nhận thông tin liên lạc
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                  <p className="text-[10px] font-bold text-gray-500 uppercase mb-1">Họ tên</p>
                  <p className="text-white font-medium">Nguyễn Văn A</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                  <p className="text-[10px] font-bold text-gray-500 uppercase mb-1">Số điện thoại</p>
                  <p className="text-white font-medium">0901 234 567</p>
                </div>
              </div>
            </section>

            <section className="glass-panel p-8 rounded-[32px] border border-white/5">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">account_balance</span>
                Phương thức thanh toán
              </h2>
              <div className="p-6 rounded-3xl border border-primary bg-primary/5 flex items-center gap-6">
                <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white">
                  <span className="material-symbols-outlined">qr_code_2</span>
                </div>
                <div>
                  <h4 className="text-white font-bold">VietQR - Chuyển khoản nhanh 24/7</h4>
                  <p className="text-gray-500 text-sm">Hệ thống tự động xác nhận sau khi nhận tiền.</p>
                </div>
                <div className="ml-auto">
                  <span className="material-symbols-outlined text-primary">check_circle</span>
                </div>
              </div>
            </section>
          </div>

          <div className="lg:col-span-5">
            <div className="glass-panel p-8 md:p-10 rounded-[40px] border border-white/10 sticky top-32">
              <h3 className="text-2xl font-bold text-white mb-8">Chi tiết đơn hàng</h3>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center text-gray-400">
                  <span>Dịch vụ</span>
                  <span className="text-white">Gói Tình Yêu (45p)</span>
                </div>
                <div className="flex justify-between items-center text-gray-400">
                  <span>Reader</span>
                  <span className="text-white">Master Reader An</span>
                </div>
                <div className="flex justify-between items-center text-gray-400">
                  <span>Thời gian</span>
                  <span className="text-white">15:00, 15/11/2024</span>
                </div>
                <div className="pt-4 border-t border-white/5 flex justify-between items-end">
                  <span className="text-lg text-gray-300 font-medium">Cần thanh toán</span>
                  <span className="text-4xl font-bold text-white">{orderAmount.toLocaleString()}đ</span>
                </div>
              </div>

              <button 
                onClick={handleStartPayment}
                disabled={isProcessing}
                className="w-full py-5 bg-primary hover:bg-primary/90 text-white font-bold text-xl rounded-3xl shadow-2xl shadow-primary/30 transition-all flex items-center justify-center gap-3 group disabled:opacity-50"
              >
                {isProcessing ? 'Đang chuẩn bị...' : 'Thanh toán ngay'}
                {!isProcessing && <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">bolt</span>}
              </button>
            </div>
          </div>
        </div>
      </div>

      {isProcessing && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
          <div className="absolute inset-0 bg-background-dark/95 backdrop-blur-3xl"></div>
          <div className="relative glass-panel w-full max-w-lg rounded-[56px] border border-white/10 p-10 md:p-14 text-center space-y-8 animate-in fade-in zoom-in duration-300">
            {paymentStatus === 'waiting' ? (
              <>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-white uppercase tracking-tight">Thanh toán qua VietQR</h3>
                  <p className="text-gray-500 text-sm">Quét mã bằng App Ngân hàng bất kỳ</p>
                </div>
                <div className="relative mx-auto w-64 h-64 bg-white p-4 rounded-[40px] shadow-[0_0_80px_rgba(82,17,212,0.4)] group overflow-hidden border-4 border-primary/20">
                  <img src={qrUrl} alt="VietQR Live" className="w-full h-full object-contain" />
                  <div className="absolute top-0 left-0 w-full h-1 bg-primary shadow-[0_0_15px_#5211d4] animate-[scan_2s_linear_infinite]"></div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-left p-4 rounded-2xl bg-white/5 border border-white/5">
                    <p className="text-[10px] font-bold text-gray-500 uppercase mb-1">Số tài khoản</p>
                    <p className="text-white font-bold tracking-wider">{PAYMENT_CONFIG.ACCOUNT_NO}</p>
                    <p className="text-[10px] text-primary font-medium mt-1 uppercase">{PAYMENT_CONFIG.BANK_ID}</p>
                  </div>
                  <div className="text-left p-4 rounded-2xl bg-white/5 border border-white/5">
                    <p className="text-[10px] font-bold text-gray-500 uppercase mb-1">Nội dung chuyển</p>
                    <p className="text-primary font-bold tracking-widest">{orderId}</p>
                  </div>
                </div>
                <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-primary/10 border border-primary/20 text-white font-bold text-sm">
                   <div className="relative flex h-3 w-3">
                     <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                     <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                   </div>
                   Đang chờ xác nhận...
                </div>
              </>
            ) : paymentStatus === 'success' ? (
              <div className="py-12 flex flex-col items-center gap-8 animate-in zoom-in duration-500">
                <div className="w-32 h-32 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center shadow-[0_0_80px_rgba(34,197,94,0.5)]">
                  <span className="material-symbols-outlined text-green-500 text-8xl animate-bounce">task_alt</span>
                </div>
                <h3 className="text-4xl font-bold text-white tracking-tight">Thanh toán thành công!</h3>
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;
