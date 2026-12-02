export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  order: number;
  active: boolean;
  itemCount?: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number; // in PKR
  salePrice?: number | null; // in PKR
  images: string[];
  video?: string; // product video (MP4/WebM)
  categoryId: string;
  categoryName?: string;
  sku: string;
  stock: number;
  featured: boolean;
  bestseller: boolean;
  newArrival: boolean;
  status: 'published' | 'draft';
  searchKeywords?: string[];
  specifications?: Record<string, string>;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Coupon {
  id: string;
  code: string;
  discountPercent: number;
  minOrderAmount: number; // in PKR
  expiryDate: string | null;
  usageLimit: number | null;
  usedCount: number;
  isActive: boolean;
  allowStacking: boolean;
  createdAt: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  total: number;
}

export interface Order {
  id: string;
  orderNumber: string; // e.g. TIL-2026-89104
  customerName: string;
  phone: string;
  email?: string;
  address: string;
  city: string;
  notes?: string;
  items: OrderItem[];
  subtotal: number;
  discountAmount: number;
  couponCode?: string | null;
  shippingFee: number;
  total: number;
  paymentMethod: 'cod' | 'bank_transfer';
  paymentStatus: 'pending' | 'verified' | 'failed';
  orderStatus: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
}

export interface StoreSettings {
  storeName: string;
  tagline: string;
  announcementText: string;
  announcementActive: boolean;
  welcomeOfferEnabled: boolean;
  welcomeOfferDiscountPercent: number; // 5 or 6, etc.
  welcomeOfferCouponCode: string; // LEGACY5 or LEGACY6
  whatsappNumber: string; // +92 303 0403968
  whatsappPrefilledMessage: string;
  supportEmail: string;
  supportPhone: string;
  locationCity: string;
  shippingFlatRate: number; // e.g. 250 PKR
  freeShippingThreshold: number; // e.g. 3500 PKR
}

export interface Review {
  id: string;
  productId?: string;
  productName?: string;
  orderNumber?: string;
  customerName: string;
  city?: string;
  rating: number; // 1 to 5
  comment: string;
  status: 'approved' | 'pending' | 'hidden';
  createdAt: string;
}
