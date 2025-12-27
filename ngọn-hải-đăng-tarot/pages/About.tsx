
import React from 'react';
import { Link } from 'react-router-dom';
import { READERS } from '../constants';

const StarLogo = ({ className = "size-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0L15.6 9.6L24 12L15.6 14.4L12 24L8.4 14.4L0 12L8.4 9.6L12 0Z" />
  </svg>
);

const About: React.FC = () => {
  return (
    <div className="bg-background-dark text-white font-display antialiased overflow-x-hidden">
      {/* Hero Section */}
      <header className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden pt-20">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] opacity-40"></div>
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay" 
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAZSqHnqG5aryt6jZvSx-ikHaUlaKTv4Xm-fTEMKmFj5vTVZTimdJeeoIOYoqYwai5NX4VV2moGTlJA5NmxFOnQQ0A6CutwJe1bpK_jsD-UoCCP5QFZP2jm0MiBa6_GKjQ2-oVUvmqLHC120Dr5IrSNQ2Yyo9ayPqbef8EY1aKwahORCJaQV-pjuQzD57pPMW_aluULZFJ6qM-sPSbFoRjv7xsx2F6mdxXXcWmnETIWGmtNdomA7oolyt6IRYBd6R48_4Y98F1k628')" }}
          ></div>
        </div>

        <div className="relative z-10 flex flex-col items-center text-center max-w-4xl px-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="mb-12 relative flex items-center justify-center">
            {/* Main Logo Visual - Star Implementation */}
            <div className="relative size-32 md:size-48 flex items-center justify-center">
              <div className="absolute inset-0 bg-white/10 blur-[60px] rounded-full animate-pulse"></div>
              <div className="absolute inset-0 bg-primary/20 blur-[40px] rounded-full"></div>
              <div className="relative z-10 text-white animate-[float_4s_ease-in-out_infinite] drop-shadow-[0_0_20px_rgba(255,255,255,0.6)]">
                <StarLogo className="size-24 md:size-40" />
              </div>
            </div>
          </div>
          <h1 className="text-5xl md:text-8xl font-bold tracking-tighter text-white mb-6 uppercase glow-text">
            Ngọn Hải Đăng
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl font-light leading-relaxed mb-10 border-l-2 border-primary pl-6 text-left md:text-center md:border-l-0 md:pl-0">
            Nơi ánh sáng tri thức soi rọi những góc khuất tâm hồn. Chúng tôi không chỉ xem bài, chúng tôi cùng bạn tìm thấy lối đi giữa màn đêm.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link to="/services" className="bg-primary hover:bg-primary/90 text-white font-bold py-4 px-10 rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(82,17,212,0.4)] flex items-center justify-center gap-2 group">
              <span>Khám phá hành trình</span>
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform text-sm">arrow_forward</span>
            </Link>
            <a href="#team" className="bg-transparent border border-white/20 hover:bg-white/10 text-white font-medium py-4 px-10 rounded-full transition-all duration-300 glass-panel flex items-center justify-center">
              Tìm hiểu đội ngũ
            </a>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 animate-bounce text-white/50">
          <span className="material-symbols-outlined text-3xl">keyboard_arrow_down</span>
        </div>
      </header>

      {/* Brand Story Section */}
      <section className="relative py-32 px-6 lg:px-8 border-t border-glass-border">
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="absolute -left-20 -top-20 w-64 h-64 bg-white/5 rounded-full blur-[80px]"></div>
              <h2 className="text-sm font-bold tracking-[0.2em] text-primary mb-4 uppercase">Câu chuyện của chúng tôi</h2>
              <h3 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight tracking-tighter">
                Hơn cả một trải bài, <br/> đó là sự thấu cảm.
              </h3>
              <div className="space-y-6 text-gray-400 font-light text-lg leading-relaxed">
                <p>
                  Giữa cuộc sống hiện đại đầy áp lực và hoài nghi, Ngọn Hải Đăng được thành lập với sứ mệnh trở thành điểm tựa tinh thần vững chắc. Chúng tôi tin rằng mỗi lá bài Tarot không mang tính phán xét, mà là tấm gương phản chiếu nội tâm chân thực nhất.
                </p>
                <p>
                  Với tông màu đen trắng chủ đạo, chúng tôi muốn loại bỏ những xao nhãng bên ngoài để tập trung hoàn toàn vào câu chuyện của bạn. Sự minh bạch, rõ ràng và ánh sáng của sự thật là những giá trị cốt lõi mà chúng tôi theo đuổi.
                </p>
              </div>
              
              <div className="mt-12 p-8 rounded-3xl border border-glass-border bg-glass-gradient relative overflow-hidden group">
                <div className="absolute inset-0 bg-shine opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
                <p className="italic text-white text-xl font-medium relative z-10 font-display">
                  "Trong bóng tối sâu thẳm nhất, một tia sáng nhỏ cũng đủ để dẫn lối về nhà."
                </p>
                <p className="mt-4 text-xs text-gray-500 uppercase tracking-widest relative z-10 font-bold">
                  — Founder Ngọn Hải Đăng
                </p>
              </div>
            </div>

            <div className="grid gap-6">
              {[
                { icon: 'lock', title: 'Bảo mật tuyệt đối', desc: 'Không gian riêng tư và an toàn. Mọi chia sẻ của bạn đều được giữ kín như màn đêm.' },
                { icon: 'diamond', title: 'Chuyên nghiệp & Tận tâm', desc: 'Đội ngũ Reader được tuyển chọn kỹ lưỡng với kinh nghiệm thực tế và đạo đức nghề nghiệp cao.' },
                { icon: 'bolt', title: 'Minh bạch & Rõ ràng', desc: 'Đặt lịch trực tuyến, thanh toán rõ ràng, không phát sinh chi phí ẩn. Chúng tôi tôn trọng thời gian của bạn.' }
              ].map((val, idx) => (
                <div key={idx} className="p-8 rounded-2xl bg-glass border border-glass-border hover:border-primary/50 transition-all duration-500 group">
                  <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mb-6 text-white group-hover:bg-primary group-hover:text-white transition-all">
                    <span className="material-symbols-outlined text-3xl">{val.icon}</span>
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-3 tracking-tight">{val.title}</h4>
                  <p className="text-gray-400 leading-relaxed font-light">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Expert Team Section */}
      <section id="team" className="py-32 bg-[#0a0a0a] relative">
        <div className="absolute inset-0 bg-[radial-gradient(#1a1a1a_1px,transparent_1px)] [background-size:20px_20px] opacity-20"></div>
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="space-y-4">
              <h2 className="text-sm font-bold tracking-[0.2em] text-primary uppercase">Đội ngũ Expert</h2>
              <h3 className="text-5xl md:text-7xl font-bold text-white tracking-tighter">Người dẫn đường</h3>
            </div>
            <Link to="/booking" className="flex items-center gap-2 text-sm font-bold text-white hover:text-primary transition-colors border-b border-transparent hover:border-primary pb-1 group">
              Xem tất cả Reader 
              <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_outward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {READERS.map((reader) => (
              <div key={reader.id} className="group relative rounded-3xl overflow-hidden bg-[#111] border border-glass-border hover:border-primary/40 transition-all duration-700 shadow-2xl">
                <div className="aspect-[3/4] overflow-hidden relative">
                  <div 
                    className="w-full h-full bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-1000 transform group-hover:scale-110" 
                    style={{ backgroundImage: `url('${reader.avatar}')` }}
                  ></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 group-hover:opacity-70 transition-opacity"></div>
                  <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    <h4 className="text-2xl font-bold text-white mb-1 tracking-tight">{reader.name}</h4>
                    <p className="text-primary text-sm font-bold mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-2 group-hover:translate-y-0 uppercase tracking-widest">
                      {reader.specialty}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-gray-400 border-t border-white/10 pt-4">
                      <span className="material-symbols-outlined text-sm">schedule</span> 
                      {reader.experience} năm kinh nghiệm
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Box Section */}
      <section className="py-32 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="relative rounded-[48px] overflow-hidden bg-white/5 border border-glass-border p-12 md:p-24 text-center group shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full group-hover:bg-primary/30 transition-all duration-700 pointer-events-none"></div>
            
            <h2 className="relative text-4xl md:text-7xl font-bold text-white mb-8 tracking-tighter uppercase font-display">
              Bạn đang tìm <br/> <span className="text-white/40 italic">câu trả lời?</span>
            </h2>
            <p className="relative text-gray-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-light leading-relaxed">
              Đừng để những băn khoăn kìm hãm bước chân bạn. Đặt lịch ngay hôm nay để nhận được sự soi sáng từ Ngọn Hải Đăng.
            </p>
            <Link 
              to="/booking" 
              className="relative inline-flex items-center gap-3 bg-white text-black hover:bg-gray-200 font-bold text-xl py-5 px-12 rounded-full transition-all duration-300 transform hover:scale-105 shadow-[0_0_40px_rgba(255,255,255,0.2)]"
            >
              Đặt lịch xem bài
              <span className="material-symbols-outlined">auto_awesome</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
