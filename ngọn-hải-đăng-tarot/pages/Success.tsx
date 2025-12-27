
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Success: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-screen pt-20 px-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/20 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="w-full max-w-2xl text-center space-y-8 relative z-10">
        <div className="size-24 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(82,17,212,0.3)] animate-float">
          <span className="material-symbols-outlined text-primary text-5xl">check_circle</span>
        </div>
        
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight">Đặt lịch thành công</h1>
          <p className="text-gray-400 text-lg max-w-lg mx-auto leading-relaxed">
            Cảm ơn bạn! Phiên trải bài đã được xác nhận. Một email chi tiết đã được gửi đến hộp thư của bạn.
          </p>
        </div>

        <div className="glass-panel rounded-[40px] overflow-hidden border border-white/10">
          <div className="bg-white/5 p-8 border-b border-white/5 space-y-2">
            <span className="text-xs font-bold text-primary uppercase tracking-[0.3em]">Mã đặt lịch</span>
            <div className="flex items-center justify-center gap-3">
              <span className="text-3xl md:text-5xl font-bold text-white tracking-widest font-mono">#XB-2024-DH9</span>
              <button className="text-gray-500 hover:text-white transition-colors"><span className="material-symbols-outlined">content_copy</span></button>
            </div>
          </div>
          <div className="p-10 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gray-500">
                  <span className="material-symbols-outlined text-lg">style</span>
                  <span className="text-sm font-bold uppercase tracking-widest">Dịch vụ</span>
                </div>
                <p className="text-white font-bold text-lg">Trải bài Tổng quan (60p)</p>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gray-500">
                  <span className="material-symbols-outlined text-lg">schedule</span>
                  <span className="text-sm font-bold uppercase tracking-widest">Thời gian</span>
                </div>
                <p className="text-white font-bold text-lg">13:30 • 15/11/2024</p>
              </div>
            </div>
            <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row gap-4">
              <button className="flex-1 py-4 bg-primary text-white font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-primary/90 transition-all">
                <span className="material-symbols-outlined">calendar_add_on</span>
                Thêm vào Google Calendar
              </button>
              <button 
                onClick={() => navigate('/')}
                className="flex-1 py-4 glass-panel text-white font-bold rounded-2xl hover:bg-white/10 transition-all"
              >
                Về trang chủ
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Success;
