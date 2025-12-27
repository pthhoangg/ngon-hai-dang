
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-6 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20">
        <div className="lg:col-span-5 flex flex-col gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-primary font-bold">
               <span className="material-symbols-outlined text-sm">auto_awesome</span>
               <span className="text-xs uppercase tracking-widest">Kết nối tâm linh</span>
            </div>
            <h1 className="text-4xl md:text-7xl font-bold text-white leading-tight">Liên hệ với <br/><span className="text-white/50">Ngọn Hải Đăng</span></h1>
            <p className="text-gray-400 text-lg leading-relaxed max-w-md">
               Bạn có câu hỏi về trải bài hay cần hỗ trợ đặt lịch? Hãy để lại lời nhắn, chúng tôi luôn sẵn sàng hỗ trợ bạn.
            </p>
          </div>

          <div className="grid gap-6">
            {[
              { icon: 'call', title: 'Hotline hỗ trợ', val: '0972 272 889 / 0949 315 956', sub: 'Thứ 2 - CN: 9:00 - 21:00' },
              { icon: 'mail', title: 'Email', val: 'ngonhaidangtarot@gmail.com', sub: 'Phản hồi trong 24h' },
              { icon: 'location_on', title: 'Địa chỉ studio', val: 'Quận Thanh Xuân, Hà Nội', sub: 'Ghé thăm studio của chúng tôi' }
            ].map((item, i) => (
              <div key={i} className="flex gap-6 p-6 rounded-3xl glass-panel border border-white/5 hover:border-primary/50 transition-all group">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white group-hover:bg-primary transition-colors shrink-0">
                  <span className="material-symbols-outlined">{item.icon}</span>
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">{item.title}</h4>
                  <p className="text-gray-400 font-medium">{item.val}</p>
                  <p className="text-gray-600 text-xs mt-1 uppercase tracking-widest">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-8">
          <div className="glass-panel rounded-[48px] p-10 md:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
            <form className="space-y-8 relative z-10">
              <h2 className="text-3xl font-bold text-white mb-4">Gửi lời nhắn</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Họ và tên</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:border-primary focus:ring-0" placeholder="Họ tên của bạn" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Email</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:border-primary focus:ring-0" placeholder="email@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Chủ đề hỗ trợ</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:border-primary focus:ring-0 appearance-none">
                  <option>Tư vấn đặt lịch</option>
                  <option>Hỗ trợ thanh toán</option>
                  <option>Khác</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Lời nhắn</label>
                <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:border-primary focus:ring-0 resize-none" placeholder="Viết tin nhắn cho chúng tôi..."></textarea>
              </div>
              <button className="w-full py-5 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/20 flex items-center justify-center gap-3 group transition-all">
                Gửi tin nhắn ngay
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>
            </form>
          </div>

          <div className="relative h-72 rounded-[48px] overflow-hidden border border-white/10 group">
             <div className="absolute inset-0 bg-black/40 z-10 group-hover:bg-transparent transition-colors"></div>
             <img src="https://picsum.photos/seed/hanoi/1000/500" alt="Map Location Hanoi" className="w-full h-full object-cover grayscale brightness-50 contrast-125" />
             <div className="absolute bottom-6 left-6 z-20 flex items-center gap-3 bg-black/80 backdrop-blur px-6 py-3 rounded-2xl border border-white/10">
               <div className="size-2 bg-green-500 rounded-full animate-pulse"></div>
               <span className="text-sm font-bold text-white">Studio đang mở cửa</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
