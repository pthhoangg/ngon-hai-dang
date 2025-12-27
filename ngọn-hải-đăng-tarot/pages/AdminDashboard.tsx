
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface BookingRecord {
  id: string;
  customerName: string;
  phone: string;
  email: string;
  service: string;
  reader: string;
  time: string;
  amount: number;
  status: string;
  createdAt: string;
}

const AdminDashboard: React.FC = () => {
  const [bookings, setBookings] = useState<BookingRecord[]>([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('lhd_bookings') || '[]');
    setBookings(data);
  }, []);

  const exportToExcel = () => {
    if (bookings.length === 0) return;

    // Tạo tiêu đề CSV
    const headers = ["Mã Đơn", "Khách Hàng", "SĐT", "Email", "Dịch Vụ", "Reader", "Thời Gian", "Số Tiền", "Trạng Thái", "Ngày Tạo"];
    const rows = bookings.map(b => [
      b.id,
      b.customerName,
      b.phone,
      b.email,
      b.service,
      b.reader,
      b.time,
      b.amount.toString(),
      b.status,
      b.createdAt
    ]);

    let csvContent = "\uFEFF"; // BOM cho Excel hiểu UTF-8 (tiếng Việt)
    csvContent += headers.join(",") + "\n";
    rows.forEach(row => {
      csvContent += row.map(cell => `"${cell}"`).join(",") + "\n";
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `Lich_Dat_NgontHaiDang_${new Date().toLocaleDateString()}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-background-dark">
      <div className="max-w-7xl mx-auto space-y-12">
        <header className="flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-6xl font-bold text-white uppercase tracking-tighter">Bảng Điều Khiển <br/><span className="text-primary">Quản Trị</span></h1>
            <p className="text-gray-500">Quản lý toàn bộ danh sách khách hàng đã đặt lịch.</p>
          </div>
          <button 
            onClick={exportToExcel}
            className="flex items-center gap-3 bg-white text-black font-bold px-8 py-4 rounded-2xl hover:bg-primary hover:text-white transition-all shadow-xl"
          >
            <span className="material-symbols-outlined">download</span>
            Xuất Excel (.csv)
          </button>
        </header>

        {/* Bảng phong cách Excel */}
        <div className="glass-panel rounded-[32px] overflow-hidden border border-white/5">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/5 border-b border-white/10">
                  <th className="p-6 text-xs font-bold text-gray-500 uppercase tracking-widest">Mã Đơn</th>
                  <th className="p-6 text-xs font-bold text-gray-500 uppercase tracking-widest">Khách Hàng</th>
                  <th className="p-6 text-xs font-bold text-gray-500 uppercase tracking-widest">Dịch Vụ / Reader</th>
                  <th className="p-6 text-xs font-bold text-gray-500 uppercase tracking-widest">Thời Gian</th>
                  <th className="p-6 text-xs font-bold text-gray-500 uppercase tracking-widest">Số Tiền</th>
                  <th className="p-6 text-xs font-bold text-gray-500 uppercase tracking-widest">Trạng Thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {bookings.length > 0 ? bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-white/5 transition-colors group">
                    <td className="p-6">
                      <span className="text-white font-mono font-bold">#{b.id}</span>
                      <div className="text-[10px] text-gray-600 mt-1">{b.createdAt}</div>
                    </td>
                    <td className="p-6">
                      <div className="text-white font-bold">{b.customerName}</div>
                      <div className="text-xs text-gray-500">{b.phone}</div>
                    </td>
                    <td className="p-6">
                      <div className="text-white text-sm">{b.service}</div>
                      <div className="text-xs text-primary font-medium">{b.reader}</div>
                    </td>
                    <td className="p-6 text-gray-300 text-sm">
                      {b.time}
                    </td>
                    <td className="p-6">
                      <span className="text-white font-bold">{b.amount.toLocaleString()}đ</span>
                    </td>
                    <td className="p-6">
                      <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-[10px] font-bold uppercase tracking-wider border border-green-500/20">
                        {b.status}
                      </span>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={6} className="p-20 text-center text-gray-600 italic">
                      Chưa có dữ liệu đặt lịch nào được ghi nhận.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex justify-center">
          <Link to="/" className="text-gray-500 hover:text-white transition-colors flex items-center gap-2 text-sm">
            <span className="material-symbols-outlined text-sm">arrow_back</span>
            Quay lại Trang chủ
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
