
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { TAROT_CARDS } from '../constants';

const Home: React.FC = () => {
  const deathCard = TAROT_CARDS.find(c => c.name === 'Death');
  const magicianCard = TAROT_CARDS.find(c => c.name === 'The Magician');
  const hermitCard = TAROT_CARDS.find(c => c.name === 'The Hermit');

  const [deathError, setDeathError] = useState(false);
  const [magicianError, setMagicianError] = useState(false);
  const [hermitError, setHermitError] = useState(false);

  return (
    <div className="flex flex-col w-full overflow-hidden bg-background-dark">
      {/* Background Orbs */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] opacity-40"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-white/10 rounded-full blur-[120px] opacity-30"></div>
      </div>

      {/* Hero Section */}
      <header className="relative min-h-screen flex flex-col items-center justify-center pt-24 px-4 overflow-hidden z-10">
        <div className="max-w-[1200px] flex flex-col md:flex-row items-center gap-12 w-full">
          <div className="flex-1 flex flex-col gap-8 text-center md:text-left z-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/20 bg-white/5 w-fit mx-auto md:mx-0 backdrop-blur-sm">
              <span className="flex size-2 rounded-full bg-green-400 animate-pulse"></span>
              <span className="text-xs font-medium text-white/80 tracking-wide uppercase">Đang mở lịch đặt cho tháng này</span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white glow-text leading-[1.1]">
              Soi Sáng <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-white/40 italic font-light font-display">Tâm Hồn Bạn</span>
            </h1>
            <p className="text-lg text-white/60 font-body max-w-xl mx-auto md:mx-0 font-light leading-relaxed">
              Ngọn Hải Đăng Tarot không chỉ là những lá bài. Chúng tôi là ánh sáng dẫn lối, giúp bạn tìm thấy sự rõ ràng giữa những mông lung của cuộc sống.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link to="/booking" className="h-12 px-8 rounded-full bg-white text-black font-bold hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                Đặt lịch tư vấn
              </Link>
              <Link to="/about" className="h-12 px-8 rounded-full border border-white/20 hover:border-white/60 hover:bg-white/5 transition-all text-white font-medium flex items-center justify-center gap-2 backdrop-blur-sm">
                Về chúng tôi
              </Link>
            </div>
          </div>

          <div className="flex-1 relative flex items-center justify-center min-h-[500px] w-full">
            <div className="absolute w-[300px] h-[300px] bg-primary/30 rounded-full blur-[80px] animate-pulse"></div>
            
            {/* Main Card: Death (XIII) - Reverted to object-cover */}
            <div className="relative w-full max-w-sm aspect-[3/4] glass-panel rounded-2xl p-6 rotate-[-6deg] z-10 floating">
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-2xl"></div>
              <div className="h-full w-full rounded-xl overflow-hidden relative bg-black">
                <img 
                  src={deathError ? deathCard?.fallbackImage : deathCard?.image} 
                  onError={() => setDeathError(true)}
                  className="absolute inset-0 w-full h-full object-cover opacity-90 transition-opacity duration-1000" 
                  alt="Death Tarot" 
                />
                <div className="absolute inset-0 flex flex-col justify-between p-6">
                  <div className="flex justify-between items-start drop-shadow-lg">
                    <span className="text-4xl font-display font-bold text-white">{deathCard?.romanNumeral}</span>
                    <span className="material-symbols-outlined text-white">all_inclusive</span>
                  </div>
                  <div className="text-center drop-shadow-lg">
                    <h3 className="text-2xl font-bold text-white mb-1 uppercase tracking-widest">{deathCard?.name}</h3>
                    <p className="text-xs text-white/90">{deathCard?.keyword}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Background Card: The Magician (I) - Reverted to object-cover */}
            <div className="absolute top-10 right-0 md:-right-10 w-full max-w-[280px] aspect-[3/4] glass-panel rounded-2xl p-4 rotate-[12deg] z-0 floating shadow-2xl" style={{ animationDelay: '1.5s' }}>
              <div className="h-full w-full rounded-xl overflow-hidden relative bg-black">
                <img 
                  src={magicianError ? magicianCard?.fallbackImage : magicianCard?.image} 
                  onError={() => setMagicianError(true)}
                  className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale transition-opacity duration-1000" 
                  alt="Magician Tarot" 
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Philosophy Preview - Reverted to object-cover */}
      <section className="py-24 px-4 bg-[#050505] relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 w-full relative">
            <div className="relative rounded-[40px] overflow-hidden aspect-[4/3] glass-panel border border-white/10 bg-black">
              <img 
                src={hermitError ? hermitCard?.fallbackImage : hermitCard?.image} 
                onError={() => setHermitError(true)}
                className="w-full h-full object-cover grayscale opacity-50" 
                alt="Hermit Tarot" 
              />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <div className="text-center p-8">
                   <span className="material-symbols-outlined text-6xl text-white/20 mb-4">history_edu</span>
                   <p className="text-white text-xl font-display italic">"Mỗi lá bài kể một câu chuyện về bạn..."</p>
                 </div>
              </div>
            </div>
          </div>
          <div className="flex-1 space-y-8 text-left">
            <span className="text-primary font-bold uppercase tracking-[0.3em] text-xs">Về chúng tôi</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Triết Lý Của Sự <br/><span className="text-white/40">Thấu Cảm & Chân Thật</span></h2>
            <p className="text-gray-400 leading-relaxed text-lg">Giữa cuộc sống bộn bề, Ngọn Hải Đăng Tarot xuất hiện như một điểm tựa tinh thần. Chúng tôi tin rằng mỗi lá bài là một tấm gương phản chiếu nội tâm, giúp bạn đối diện với chính mình một cách dũng cảm nhất.</p>
            <Link to="/about" className="inline-flex items-center gap-3 text-white font-bold group">
               Tìm hiểu sâu hơn về triết lý
               <span className="w-8 h-[1px] bg-primary group-hover:w-12 transition-all"></span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
