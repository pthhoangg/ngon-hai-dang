
import { Service, ServiceCategory, Reader } from './types';

export interface TarotCard {
  id: number;
  name: string;
  vietName: string;
  romanNumeral: string;
  image: string;
  fallbackImage: string; // Đường dẫn dự phòng từ CDN
  keyword: string;
}

// Registry tập trung cho bộ bài
export const TAROT_CARDS: TarotCard[] = [
  { id: 0, name: 'The Fool', vietName: 'Chàng Khờ', romanNumeral: '0', image: 'input_file_1.png', fallbackImage: 'https://www.sacred-texts.com/tarot/pkt/img/ar00.jpg', keyword: 'Khởi đầu, Tự do' },
  { id: 1, name: 'The Magician', vietName: 'Nhà Ảo Thuật', romanNumeral: 'I', image: 'input_file_2.png', fallbackImage: 'https://www.sacred-texts.com/tarot/pkt/img/ar01.jpg', keyword: 'Sáng tạo, Kỹ năng' },
  { id: 2, name: 'The High Priestess', vietName: 'Nữ Tư Tế', romanNumeral: 'II', image: 'input_file_3.png', fallbackImage: 'https://www.sacred-texts.com/tarot/pkt/img/ar02.jpg', keyword: 'Trực giác, Bí ẩn' },
  { id: 3, name: 'The Empress', vietName: 'Nữ Hoàng', romanNumeral: 'III', image: 'input_file_4.png', fallbackImage: 'https://www.sacred-texts.com/tarot/pkt/img/ar03.jpg', keyword: 'Sự màu mỡ, Nuôi dưỡng' },
  { id: 4, name: 'The Emperor', vietName: 'Hoàng Đế', romanNumeral: 'IV', image: 'input_file_5.png', fallbackImage: 'https://www.sacred-texts.com/tarot/pkt/img/ar04.jpg', keyword: 'Quyền lực, Cấu trúc' },
  { id: 5, name: 'The Hierophant', vietName: 'Đại Tư Tế', romanNumeral: 'V', image: 'input_file_6.png', fallbackImage: 'https://www.sacred-texts.com/tarot/pkt/img/ar05.jpg', keyword: 'Truyền thống, Niềm tin' },
  { id: 6, name: 'The Lovers', vietName: 'Tình Nhân', romanNumeral: 'VI', image: 'input_file_7.png', fallbackImage: 'https://www.sacred-texts.com/tarot/pkt/img/ar06.jpg', keyword: 'Lựa chọn, Kết nối' },
  { id: 7, name: 'The Chariot', vietName: 'Chiến Xa', romanNumeral: 'VII', image: 'input_file_8.png', fallbackImage: 'https://www.sacred-texts.com/tarot/pkt/img/ar07.jpg', keyword: 'Quyết tâm, Chiến thắng' },
  { id: 8, name: 'Strength', vietName: 'Sức Mạnh', romanNumeral: 'VIII', image: 'input_file_9.png', fallbackImage: 'https://www.sacred-texts.com/tarot/pkt/img/ar08.jpg', keyword: 'Can đảm, Kiên nhẫn' },
  { id: 9, name: 'The Hermit', vietName: 'Ẩn Sĩ', romanNumeral: 'IX', image: 'input_file_10.png', fallbackImage: 'https://www.sacred-texts.com/tarot/pkt/img/ar09.jpg', keyword: 'Chiêm nghiệm, Cô độc' },
  { id: 10, name: 'Wheel of Fortune', vietName: 'Bánh Xe Số Phận', romanNumeral: 'X', image: 'input_file_11.png', fallbackImage: 'https://www.sacred-texts.com/tarot/pkt/img/ar10.jpg', keyword: 'Thay đổi, Định mệnh' },
  { id: 11, name: 'Justice', vietName: 'Công Lý', romanNumeral: 'XI', image: 'input_file_12.png', fallbackImage: 'https://www.sacred-texts.com/tarot/pkt/img/ar11.jpg', keyword: 'Công bằng, Sự thật' },
  { id: 12, name: 'The Hanged Man', vietName: 'Người Treo', romanNumeral: 'XII', image: 'input_file_13.png', fallbackImage: 'https://www.sacred-texts.com/tarot/pkt/img/ar12.jpg', keyword: 'Hy sinh, Góc nhìn mới' },
  { id: 13, name: 'Death', vietName: 'Cái Chết', romanNumeral: 'XIII', image: 'input_file_14.png', fallbackImage: 'https://www.sacred-texts.com/tarot/pkt/img/ar13.jpg', keyword: 'Sự kết thúc, Chuyển hóa' },
  { id: 14, name: 'Temperance', vietName: 'Tiết Độ', romanNumeral: 'XIV', image: 'input_file_15.png', fallbackImage: 'https://www.sacred-texts.com/tarot/pkt/img/ar14.jpg', keyword: 'Cân bằng, Điều độ' },
  { id: 15, name: 'The Devil', vietName: 'Ác Quỷ', romanNumeral: 'XV', image: 'input_file_16.png', fallbackImage: 'https://www.sacred-texts.com/tarot/pkt/img/ar15.jpg', keyword: 'Sự ràng buộc, Ham muốn' },
  { id: 16, name: 'The Tower', vietName: 'Tòa Tháp', romanNumeral: 'XVI', image: 'input_file_17.png', fallbackImage: 'https://www.sacred-texts.com/tarot/pkt/img/ar16.jpg', keyword: 'Biến động, Giải phóng' },
  { id: 17, name: 'The Star', vietName: 'Ngôi Sao', romanNumeral: 'XVII', image: 'input_file_18.png', fallbackImage: 'https://www.sacred-texts.com/tarot/pkt/img/ar17.jpg', keyword: 'Hy vọng, Chữa lành' },
  { id: 18, name: 'The Moon', vietName: 'Mặt Trăng', romanNumeral: 'XVIII', image: 'input_file_19.png', fallbackImage: 'https://www.sacred-texts.com/tarot/pkt/img/ar18.jpg', keyword: 'Ảo ảnh, Trực giác' },
  { id: 19, name: 'The Sun', vietName: 'Mặt Trời', romanNumeral: 'XIX', image: 'input_file_20.png', fallbackImage: 'https://www.sacred-texts.com/tarot/pkt/img/ar19.jpg', keyword: 'Niềm vui, Thành công' },
  { id: 20, name: 'Judgement', vietName: 'Phán Xét', romanNumeral: 'XX', image: 'input_file_21.png', fallbackImage: 'https://www.sacred-texts.com/tarot/pkt/img/ar20.jpg', keyword: 'Sự tỉnh thức, Tha thứ' },
  { id: 21, name: 'The World', vietName: 'Thế Giới', romanNumeral: 'XXI', image: 'input_file_0.png', fallbackImage: 'https://www.sacred-texts.com/tarot/pkt/img/ar21.jpg', keyword: 'Hoàn thành, Du hành' }
];

export const getRandomCard = (): TarotCard => {
  return TAROT_CARDS[Math.floor(Math.random() * TAROT_CARDS.length)];
};

export const SERVICES: Service[] = [
  {
    id: 's1',
    name: 'Trải bài Tổng quan',
    price: 300000,
    duration: 30,
    description: 'Dành cho những câu hỏi nhanh và định hướng ngắn hạn.',
    features: ['Tổng quan năng lượng', '3 câu hỏi cụ thể', 'Lời khuyên định hướng'],
    category: ServiceCategory.BASIC,
    icon: 'filter_drama'
  },
  {
    id: 's2',
    name: 'Gói Tình Yêu',
    price: 500000,
    duration: 45,
    description: 'Chuyên sâu về mối quan hệ và kết nối cảm xúc.',
    features: ['Phân tích mối quan hệ', 'Dự đoán tương lai gần', 'Lời khuyên chữa lành'],
    category: ServiceCategory.LOVE,
    icon: 'favorite'
  },
  {
    id: 's3',
    name: 'Gói Sự Nghiệp',
    price: 500000,
    duration: 45,
    description: 'Định hướng công việc, tài chính và thăng tiến.',
    features: ['Phân tích cơ hội', 'Định hướng tài chính', 'Lời khuyên phát triển'],
    category: ServiceCategory.CAREER,
    icon: 'work'
  },
  {
    id: 's4',
    name: 'Gói Chuyên Sâu',
    price: 1000000,
    duration: 90,
    description: 'Bức tranh toàn cảnh 12 tháng và chiến lược cuộc sống.',
    features: ['Dự báo 12 tháng', 'Phân tích sâu mọi mặt', 'Tư vấn chiến lược'],
    category: ServiceCategory.INDEPTH,
    icon: 'diamond'
  }
];

export const READERS: Reader[] = [
  {
    id: 'r1',
    name: 'Master Reader An',
    experience: 5,
    specialty: 'Chuyên gia Tình cảm',
    avatar: 'https://picsum.photos/seed/an/400/500',
    description: 'Với 5 năm thấu cảm tâm hồn, An giúp bạn gỡ rối tơ lòng.'
  },
  {
    id: 'r2',
    name: 'Reader Minh',
    experience: 3,
    specialty: 'Chuyên gia Sự nghiệp',
    avatar: 'https://picsum.photos/seed/minh/400/500',
    description: 'Minh tập trung vào các chiến lược phát triển bản thân.'
  },
  {
    id: 'r3',
    name: 'Reader Lan',
    experience: 4,
    specialty: 'Chữa lành tâm hồn',
    avatar: 'https://picsum.photos/seed/lan/400/500',
    description: 'Lan đồng hành cùng bạn trên con đường tìm lại chính mình.'
  },
  {
    id: 'r4',
    name: 'Reader Tuấn',
    experience: 6,
    specialty: 'Định hướng tương lai',
    avatar: 'https://picsum.photos/seed/tuan/400/500',
    description: 'Tuấn đưa ra những dự báo sắc sảo về xu hướng sắp tới.'
  }
];

export const TIME_SLOTS = [
  '09:00', '10:30', '13:30', '15:00', '16:30', '19:00', '20:30'
];
