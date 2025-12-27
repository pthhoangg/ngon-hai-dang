
import { Link, useLocation } from 'react-router-dom';
import React from 'react';

const StarLogo = ({ className = "size-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0L15.6 9.6L24 12L15.6 14.4L12 24L8.4 14.4L0 12L8.4 9.6L12 0Z" />
  </svg>
);

const Navbar: React.FC = () => {
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className="glass-panel mx-4 mt-4 rounded-xl px-6 py-4 max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative size-10 flex items-center justify-center transition-transform group-hover:scale-110">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-white/20 blur-xl rounded-full group-hover:bg-primary/40 transition-colors"></div>
            {/* The Star */}
            <div className="relative z-10 text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]">
              <StarLogo className="size-8" />
            </div>
          </div>
          <span className="text-white font-bold text-lg tracking-wider uppercase">Ngọn Hải Đăng</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {[
            { label: 'Trang chủ', path: '/' },
            { label: 'Giới thiệu', path: '/about' },
            { label: 'Dịch vụ', path: '/services' },
            { label: 'Thông điệp AI', path: '/daily-insight' },
            { label: 'Liên hệ', path: '/contact' },
          ].map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-sm font-medium transition-all ${
                location.pathname === item.path
                  ? 'text-white border-b-2 border-white/40 pb-1'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Link
            to="/booking"
            className="group relative overflow-hidden rounded-full bg-white text-black px-6 py-2.5 text-sm font-bold transition-all hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]"
          >
            <span className="relative z-10 flex items-center gap-2">
              Đặt lịch ngay
              <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
