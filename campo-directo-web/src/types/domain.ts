export type UserRole = 'producer' | 'consumer' | 'admin';

export type ProductType = 'criollo' | 'ecologico' | 'doble_yema' | 'codorniz' | 'campesino';
export type Presentation = 'unidad' | 'panal' | 'cubeta' | 'docena';
export type Availability = 'today' | 'tomorrow' | 'out_of_stock';
export type DeliveryTime = 'morning' | 'afternoon' | 'fullday';

export interface Location {
  lat: number;
  lng: number;
  municipio: string;
  vereda: string;
  departamento: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar?: string;
  createdAt: string;
}

export interface Producer {
  id: string;
  userId: string;
  name: string;
  farmName: string;
  bio: string;
  avatar: string;
  coverImage: string;
  location: Location;
  distanceKm?: number;
  rating: number;
  reviewCount: number;
  responseTime: string;
  totalSales: number;
  isVerified: boolean;
  isActive: boolean;
  phone: string;
  whatsapp?: string;
  joinedYear: number;
  certifications: string[];
  deliveryTimes: DeliveryTime[];
  createdAt: string;
}

export interface Product {
  id: string;
  producerId: string;
  producer?: Producer;
  name: string;
  description: string;
  type: ProductType;
  presentation: Presentation;
  quantity: number;
  unit: string;
  price: number;
  pricePerUnit?: number;
  images: string[];
  availability: Availability;
  deliveryTime?: DeliveryTime;
  rating: number;
  reviewCount: number;
  isOrganic: boolean;
  isFeatured: boolean;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Review {
  id: string;
  reviewerId: string;
  reviewerName: string;
  reviewerAvatar?: string;
  targetId: string;
  targetType: 'producer' | 'product';
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  participantId: string;
  participantName: string;
  participantAvatar?: string;
  participantRole: UserRole;
  productId?: string;
  productName?: string;
  messages: Message[];
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

export interface FilterState {
  productType: ProductType[];
  presentation: Presentation[];
  priceRange: [number, number];
  maxDistance: number;
  availability: 'today' | 'any';
  minRating: number;
  municipio: string;
  isOrganic: boolean;
}

export interface DashboardStats {
  totalMessages: number;
  totalViews: number;
  availabilityPercent: number;
  activeProducts: number;
  totalSales: number;
  weeklyContacts: number;
}
