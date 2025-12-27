
import { GoogleGenAI } from "@google/genai";
import React, { useState } from 'react';
import { getRandomCard, TarotCard } from '../constants';

const DailyReading: React.FC = () => {
  const [selectedCard, setSelectedCard] = useState<TarotCard | null>(null);
  const [reading, setReading] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [imgLoaded, setImgLoaded] = useState<boolean>(false);
  const [useFallback, setUseFallback] = useState<boolean>(false);

  const generateReading = async (cardName: string) => {
    setLoading(true);
    setReading('');
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Bạn là một chuyên gia Tarot tại Ngọn Hải Đăng Tarot. Hãy giải nghĩa lá bài "${cardName}" cho một ngày mới của người dùng. Giọng văn nên huyền bí, sâu sắc, truyền cảm hứng và đậm chất triết lý. Hãy viết khoảng 150 chữ bằng tiếng Việt.`,
        config: {
          temperature: 0.8,
          topK: 40,
        },
      });
      setReading(response.text || 'Vũ trụ đang giữ im lặng. Hãy thử lại sau.');
    } catch (error) {
      console.error(error);
      setReading('Ánh sáng từ Ngọn Hải Đăng đang bị mờ nhạt. Vui lòng kiểm tra kết nối.');
    } finally {
      setLoading(false);
    }
  };

  const handleDrawCard = () => {
    if (loading) return;
    const card = getRandomCard();
    setSelectedCard(card);
    setImgLoaded(false);
    setUseFallback(false);
    setIsFlipped(true);
    generateReading(card.name);
  };

  const reset = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setSelectedCard(null);
      setReading('');
      setImgLoaded(false);
      setUseFallback(false);
    }, 300);
  };

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen flex flex-col items-center">
      <div className="max-w-4xl w-full text-center space-y-12">
        <header className="space-y-4">
          <h1 className="text-4xl md:text-7xl font-bold text-white uppercase tracking-tighter">Thông điệp <span className="text-primary">Ngày mới</span></h1>
          <p className="text-gray-400 text-lg md:text-xl font-light">Hãy thả lỏng tâm trí, hít một hơi thật sâu và chạm vào lá bài để nhận thông điệp.</p>
        </header>

        <div className="relative flex flex-col items-center justify-center min-h-[500px]">
          {!isFlipped ? (
            <div 
              onClick={handleDrawCard}
              className="w-64 h-96 rounded-[32px] glass-panel border-2 border-primary/40 cursor-pointer group relative overflow-hidden flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-[0_0_50px_rgba(82,17,212,0.3)]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10 flex flex-col items-center gap-4 text-white/50 group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-6xl">touch_app</span>
                <span className="font-bold uppercase tracking-widest text-xs">Chạm để rút bài</span>
              </div>
            </div>
          ) : (
            <div className="flex flex-col lg:flex-row items-start gap-12 w-full animate-in fade-in zoom-in duration-700">
              {/* Card Container - Auto-fit to Image aspect ratio */}
              <div className="relative w-full max-w-[280px] mx-auto lg:mx-0 rounded-2xl overflow-hidden border border-primary/30 shadow-[0_0_40px_rgba(82,17,212,0.2)] shrink-0 bg-[#080808]">
                {!imgLoaded && (
                  <div className="w-full aspect-[2/3.5] flex flex-col items-center justify-center bg-zinc-900 animate-pulse gap-3">
                    <span className="material-symbols-outlined text-primary text-4xl animate-spin">flare</span>
                  </div>
                )}
                <img 
                  src={useFallback ? selectedCard?.fallbackImage : selectedCard?.image} 
                  alt={selectedCard?.name} 
                  onLoad={() => setImgLoaded(true)}
                  onError={() => {
                    if (!useFallback) setUseFallback(true);
                  }}
                  className={`w-full h-auto block transition-all duration-700 ${imgLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} 
                />
                
                {/* Subtle Inner Overlay */}
                <div className="absolute inset-0 pointer-events-none border border-white/5 rounded-2xl"></div>
                
                {/* Scanline Effect when loading */}
                {!imgLoaded && <div className="absolute top-0 left-0 w-full h-1 bg-primary/50 shadow-[0_0_15px_rgba(82,17,212,0.8)] animate-[scan_2s_linear_infinite] z-20"></div>}
              </div>
              
              {/* Text Area Container - Removed overflow-hidden to fix badge clipping */}
              <div className="flex-1 text-left glass-panel p-8 md:p-12 rounded-[48px] border border-white/10 relative self-stretch flex flex-col justify-center">
                {/* Fixed Badge: English name, correctly positioned outside overflow restriction */}
                <div className="absolute -top-4 right-8 bg-primary px-6 py-2.5 rounded-full text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-white shadow-[0_8px_20px_rgba(82,17,212,0.4)] z-50 border border-white/20 whitespace-nowrap">
                  {selectedCard?.name}
                </div>
                
                {loading ? (
                  <div className="flex flex-col items-center justify-center py-12 gap-6 w-full">
                    <div className="relative w-16 h-16">
                      <div className="absolute inset-0 border-4 border-primary/20 rounded-full"></div>
                      <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                      <span className="absolute inset-0 flex items-center justify-center material-symbols-outlined text-primary animate-pulse">flare</span>
                    </div>
                    <div className="space-y-2 text-center">
                      <h3 className="text-xl font-bold text-white animate-pulse">Đang trải bài...</h3>
                      <p className="text-gray-500 text-sm italic">Hệ thống AI đang giải mã năng lượng</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6 animate-in fade-in duration-1000 w-full">
                    <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest">
                       <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                       Keywords: {selectedCard?.keyword}
                    </div>
                    <p className="text-gray-200 text-lg md:text-xl italic leading-relaxed font-light">
                      "{reading}"
                    </p>
                    <button 
                      onClick={reset}
                      className="mt-4 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white text-xs font-bold uppercase hover:bg-white/10 transition-all flex items-center gap-2 group w-fit"
                    >
                      <span className="material-symbols-outlined text-sm group-hover:rotate-180 transition-transform duration-500">refresh</span>
                      Rút lá bài khác
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
      
      <style>{`
        @keyframes scan {
          0% { top: 0; }
          100% { top: 100%; }
        }
      `}</style>
    </div>
  );
};

export default DailyReading;
