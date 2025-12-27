
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SERVICES, READERS, TIME_SLOTS } from '../constants';
import { BookingState, Service, Reader } from '../types';

const Booking: React.FC = () => {
  const navigate = useNavigate();
  const [booking, setBooking] = useState<Partial<BookingState>>({
    service: SERVICES[0],
    reader: READERS[0],
    date: new Date(),
    timeSlot: TIME_SLOTS[2]
  });

  const handleNext = () => {
    // In a real app, validation goes here
    navigate('/checkout');
  };

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Form Steps */}
        <div className="lg:col-span-8 flex flex-col gap-12">
          <header className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-primary text-sm font-bold uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              Booking System
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight">Đặt lịch xem bài</h1>
            <p className="text-gray-500 text-lg font-light">Chọn dịch vụ, reader và thời gian phù hợp để những lá bài dẫn lối cho bạn.</p>
          </header>

          {/* Step 1: Services */}
          <section className="space-y-6">
            <h3 className="text-2xl font-bold text-white flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/5 border border-white/10 text-sm">1</span>
              Chọn loại dịch vụ
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {SERVICES.map((s) => (
                <div 
                  key={s.id}
                  onClick={() => setBooking({...booking, service: s})}
                  className={`group relative cursor-pointer glass-panel p-6 rounded-3xl border transition-all duration-300 ${
                    booking.service?.id === s.id ? 'border-primary bg-primary/10' : 'border-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="flex justify-between items-start mb-6">
                    <span className="material-symbols-outlined text-white/70 group-hover:text-primary text-3xl transition-colors">{s.icon}</span>
                    <span className="text-[10px] font-bold px-2 py-1 rounded bg-white/5 text-white/70 border border-white/5 uppercase">{s.duration}m</span>
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">{s.name}</h4>
                  <div className="mt-auto flex items-center justify-between pt-6 border-t border-white/5">
                    <span className="text-lg font-bold text-white">{(s.price/1000).toLocaleString()}k</span>
                    <div className={`w-6 h-6 rounded-full border flex items-center justify-center transition-colors ${
                      booking.service?.id === s.id ? 'bg-primary border-primary' : 'border-white/20'
                    }`}>
                      {booking.service?.id === s.id && <div className="w-2 h-2 bg-white rounded-full"></div>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Step 2: Readers */}
          <section className="space-y-6">
            <h3 className="text-2xl font-bold text-white flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/5 border border-white/10 text-sm">2</span>
              Chọn Reader
            </h3>
            <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
              {READERS.map((r) => (
                <div 
                  key={r.id}
                  onClick={() => setBooking({...booking, reader: r})}
                  className="cursor-pointer group flex flex-col items-center gap-4 min-w-[120px]"
                >
                  <div className="relative">
                    <div className={`w-20 h-20 rounded-full p-1 border-2 transition-all duration-300 ${
                      booking.reader?.id === r.id ? 'border-primary scale-110' : 'border-transparent'
                    }`}>
                      <img src={r.avatar} alt={r.name} className={`w-full h-full rounded-full object-cover transition-all ${booking.reader?.id === r.id ? '' : 'grayscale'}`} />
                    </div>
                    {booking.reader?.id === r.id && (
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs border-2 border-background-dark">
                         <span className="material-symbols-outlined text-sm">check</span>
                      </div>
                    )}
                  </div>
                  <span className={`text-sm font-medium transition-colors ${booking.reader?.id === r.id ? 'text-primary' : 'text-gray-500 group-hover:text-white'}`}>
                    {r.name}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Step 3: DateTime */}
          <section className="space-y-6">
            <h3 className="text-2xl font-bold text-white flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/5 border border-white/10 text-sm">3</span>
              Chọn Thời gian
            </h3>
            <div className="glass-panel p-8 rounded-[32px] grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h4 className="text-white font-bold text-xl">Tháng 11 2024</h4>
                  <div className="flex gap-2">
                    <button className="p-2 rounded-full hover:bg-white/10 text-white"><span className="material-symbols-outlined">chevron_left</span></button>
                    <button className="p-2 rounded-full hover:bg-white/10 text-white"><span className="material-symbols-outlined">chevron_right</span></button>
                  </div>
                </div>
                <div className="grid grid-cols-7 gap-2 text-center">
                  {['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'].map(d => <span key={d} className="text-xs font-bold text-gray-600 py-2">{d}</span>)}
                  {Array.from({length: 30}).map((_, i) => {
                    const day = i + 1;
                    const isSelected = day === 15; // Mock selection
                    return (
                      <button 
                        key={i} 
                        className={`aspect-square flex items-center justify-center rounded-full text-sm transition-all ${
                          isSelected ? 'bg-primary text-white font-bold shadow-lg shadow-primary/30' : 'text-gray-400 hover:bg-white/5'
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="space-y-6 md:border-l border-white/5 md:pl-12">
                <h4 className="text-white font-bold text-xl">Giờ trống</h4>
                <div className="grid grid-cols-2 gap-3">
                  {TIME_SLOTS.map(slot => (
                    <button 
                      key={slot}
                      onClick={() => setBooking({...booking, timeSlot: slot})}
                      className={`py-3 px-4 rounded-2xl text-sm font-medium transition-all border ${
                        booking.timeSlot === slot ? 'bg-primary border-primary text-white' : 'glass-panel border-white/5 text-gray-400 hover:border-white/20 hover:text-white'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Step 4: Customer Info */}
          <section className="space-y-6">
            <h3 className="text-2xl font-bold text-white flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/5 border border-white/10 text-sm">4</span>
              Thông tin của bạn
            </h3>
            <div className="glass-panel p-8 rounded-[32px] grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="space-y-2">
                 <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Họ và tên</label>
                 <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:border-primary focus:ring-0 transition-all" placeholder="Nguyễn Văn A" />
               </div>
               <div className="space-y-2">
                 <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Số điện thoại / Zalo</label>
                 <input type="tel" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:border-primary focus:ring-0 transition-all" placeholder="0909xxxxxx" />
               </div>
               <div className="space-y-2 md:col-span-2">
                 <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Email (nhận xác nhận)</label>
                 <input type="email" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:border-primary focus:ring-0 transition-all" placeholder="name@email.com" />
               </div>
            </div>
          </section>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-4 relative">
          <div className="sticky top-32 glass-panel p-8 rounded-[40px] border border-white/10 space-y-8">
            <h3 className="text-2xl font-bold text-white border-b border-white/5 pb-6">Tóm tắt đơn đặt</h3>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-16 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-white/40 text-3xl">{booking.service?.icon}</span>
                </div>
                <div>
                  <p className="text-white font-bold">{booking.service?.name}</p>
                  <p className="text-gray-500 text-sm">{booking.service?.duration} phút</p>
                  <p className="text-primary font-bold mt-1">{(booking.service?.price! / 1000).toLocaleString()}k</p>
                </div>
              </div>
              <div className="flex gap-4">
                <img src={booking.reader?.avatar} alt={booking.reader?.name} className="w-16 h-16 rounded-full object-cover shrink-0" />
                <div className="flex flex-col justify-center">
                  <p className="text-xs text-gray-600 uppercase font-bold tracking-widest">Reader</p>
                  <p className="text-white font-bold">{booking.reader?.name}</p>
                </div>
              </div>
              <div className="flex gap-4 items-center glass-panel p-4 rounded-2xl border border-white/5">
                <span className="material-symbols-outlined text-primary">event_available</span>
                <div>
                  <p className="text-white font-bold text-sm">{booking.timeSlot}, 15/11/2024</p>
                </div>
              </div>
            </div>

            <div className="border-t border-white/5 pt-6 space-y-4">
               <div className="flex justify-between items-center text-gray-400">
                 <span>Tạm tính</span>
                 <span>{(booking.service?.price!).toLocaleString()}đ</span>
               </div>
               <div className="flex justify-between items-center text-gray-400">
                 <span>Giảm giá</span>
                 <span>0đ</span>
               </div>
               <div className="flex justify-between items-center pt-2">
                 <span className="text-lg font-bold text-white">Tổng cộng</span>
                 <span className="text-3xl font-bold text-primary">{(booking.service?.price!).toLocaleString()}đ</span>
               </div>
            </div>

            <button 
              onClick={handleNext}
              className="w-full py-5 bg-primary hover:bg-primary/90 text-white font-bold text-lg rounded-3xl shadow-xl shadow-primary/20 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 group"
            >
              Thanh toán ngay
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
            <p className="text-xs text-center text-gray-600">Bằng việc đặt lịch, bạn đồng ý với điều khoản dịch vụ của chúng tôi.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
