
export enum ServiceCategory {
  BASIC = 'BASIC',
  LOVE = 'LOVE',
  CAREER = 'CAREER',
  INDEPTH = 'INDEPTH'
}

export interface Service {
  id: string;
  name: string;
  price: number;
  duration: number;
  description: string;
  features: string[];
  category: ServiceCategory;
  icon: string;
}

export interface Reader {
  id: string;
  name: string;
  experience: number;
  specialty: string;
  avatar: string;
  description: string;
}

export interface BookingState {
  service?: Service;
  reader?: Reader;
  date?: Date;
  timeSlot?: string;
  customerInfo?: {
    name: string;
    phone: string;
    email: string;
    note?: string;
  };
}
