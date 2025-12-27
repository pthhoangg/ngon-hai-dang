
import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-20 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6">
            <span className="material-symbols-outlined text-primary text-[18px]">auto_awesome</span>
            <span className="text-xs font-medium text-white/90 uppercase tracking-[0.2em]">Dịch vụ chuyên nghiệp</span>
          </div>
          <h1 className="text-4xl md:text-7xl font-bold text-white mb-6">
            Lựa Chọn <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/40">Vận Mệnh</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
            Mỗi phiên trải bài là một hành trình khám phá tâm hồn. Chúng tôi cung cấp đa dạng gói dịch vụ phù hợp với mọi nhu cầu của bạn.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => (
            <div key={service.id} className={`glass-panel rounded-3xl p-8 flex flex-col gap-8 transition-all duration-500 hover:-translate-y-2 hover:border-primary/40 group relative overflow-hidden ${service.id === 's2' ? 'ring-2 ring-primary/50 bg-primary/5' : ''}`}>
              {service.id === 's2' && (
                <div className="absolute top-4 left-1/2 -translate-x-1/2">
                   <span className="bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">Phổ biến nhất</span>
                </div>
              )}
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 text-white group-hover:bg-primary transition-colors">
                  <span className="material-symbols-outlined text-3xl">{service.icon}</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{service.name}</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-3xl font-bold text-white">{(service.price / 1000).toLocaleString()}k</span>
                  <span className="text-gray-500 text-sm">/ {service.duration} phút</span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">{service.description}</p>
                
                <div className="space-y-4 pt-6 border-t border-white/5">
                  {service.features.map((feature, i) => (
                    <div key={i} className="flex gap-3 text-sm text-gray-300">
                      <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link 
                to="/booking"
                className={`mt-auto w-full py-4 rounded-2xl font-bold text-sm transition-all text-center ${
                  service.id === 's2' 
                    ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                    : 'bg-white/5 hover:bg-white text-white hover:text-black border border-white/5'
                }`}
              >
                Đặt lịch ngay
              </Link>
            </div>
          ))}
        </div>

        {/* Feature/Trust Section */}
        <div className="mt-32 glass-panel rounded-[40px] p-12 md:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-primary/20 rounded-full blur-[100px]"></div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="flex flex-col gap-8">
              <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">Tại sao chọn Ngọn Hải Đăng?</h2>
              <p className="text-gray-400 text-lg leading-relaxed">
                Chúng tôi mang đến sự thấu hiểu và ánh sáng cho những góc khuất trong tâm hồn bạn. 
                Mọi phiên trải bài đều được thực hiện với sự tận tâm, trung thực và bảo mật tuyệt đối.
              </p>
              <div className="grid gap-6">
                {[
                  { icon: 'lock', title: 'Bảo mật tuyệt đối', sub: 'Thông tin của bạn được giữ kín 100%' },
                  { icon: 'verified_user', title: 'Reader kinh nghiệm', sub: 'Đội ngũ reader trên 5 năm kinh nghiệm' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-primary border border-primary/30 shrink-0">
                      <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-xl">{item.title}</h4>
                      <p className="text-gray-500 text-sm">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative rounded-3xl overflow-hidden aspect-video border border-white/10 group">
              <div className="absolute inset-0 bg-black/40 z-10 group-hover:bg-transparent transition-colors"></div>
              <img 
                src="https://picsum.photos/seed/altar/800/600" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                alt="Mystical tarot cards altar"
              />
              <div className="absolute bottom-6 left-6 z-20">
                <p className="text-white text-lg font-medium italic">"Ánh sáng dẫn lối cho tâm hồn"</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
