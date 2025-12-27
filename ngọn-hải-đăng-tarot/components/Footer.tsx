
import React from 'react';
import { Link } from 'react-router-dom';

const StarLogo = ({ className = "size-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0L15.6 9.6L24 12L15.6 14.4L12 24L8.4 14.4L0 12L8.4 9.6L12 0Z" />
  </svg>
);

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-16">
          <div className="flex flex-col gap-6 max-w-xs">
            <div className="flex items-center gap-3">
              <div className="relative size-10 flex items-center justify-center">
                <div className="absolute inset-0 bg-primary/20 blur-md rounded-full"></div>
                <div className="relative z-10 text-white">
                  <StarLogo className="size-7" />
                </div>
              </div>
              <span className="text-white font-bold text-xl tracking-wider uppercase">Ngọn Hải Đăng</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Nơi ánh sáng tri thức dẫn lối, giải mã những bí ẩn và định hướng tương lai cho bạn.
            </p>
            <div className="flex gap-4">
              {['Fb', 'Ig', 'Tt'].map(social => (
                <a key={social} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all" href="#">
                  <span className="text-xs font-bold">{social}</span>
                </a>
              ))}
            </div>
          </div>
          
          <div className="flex flex-wrap gap-16">
            <div className="flex flex-col gap-4">
              <h4 className="text-white font-bold text-base">Khám phá</h4>
              <Link className="text-gray-400 text-sm hover:text-white transition-colors" to="/">Về chúng tôi</Link>
              <Link className="text-gray-400 text-sm hover:text-white transition-colors" to="/services">Dịch vụ Tarot</Link>
              <Link className="text-gray-400 text-sm hover:text-white transition-colors" to="/daily-insight">Thông điệp AI</Link>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="text-white font-bold text-base">Hỗ trợ</h4>
              <Link className="text-gray-400 text-sm hover:text-white transition-colors" to="/contact">Liên hệ</Link>
              <a className="text-gray-400 text-sm hover:text-white transition-colors" href="#">Chính sách bảo mật</a>
              <a className="text-gray-400 text-sm hover:text-white transition-colors" href="#">Điều khoản dịch vụ</a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© 2024 Ngọn Hải Đăng Tarot. All rights reserved.</p>
          <div className="flex gap-6">
            <a className="hover:text-white transition-colors" href="#">Privacy Policy</a>
            <a className="hover:text-white transition-colors" href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
