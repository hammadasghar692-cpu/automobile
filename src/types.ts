export type CurrencyCode = 'USD' | 'EUR' | 'GBP';

export interface CurrencyRate {
  code: CurrencyCode;
  symbol: string;
  rate: number;
}

export interface Vehicle {
  year: number;
  make: string;
  model: string;
  trim?: string;
}

export interface ProductSpecification {
  name: string;
  value: string;
}

export interface ProductReview {
  id: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  date: string;
  comment: string;
  verifiedPurchase: boolean;
  vehicleFitted?: string;
  helpfulCount: number;
}

export interface ProductQA {
  id: string;
  question: string;
  askedBy: string;
  askedDate: string;
  answer?: string;
  answeredBy?: string;
  answeredDate?: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  category: string;
  brand: string;
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  images: string[];
  stock: number;
  rating: number;
  reviewCount: number;
  badge?: 'Best Seller' | 'New' | 'Limited Edition' | 'Carbon Fiber' | 'Sale';
  compatibleVehicles: Vehicle[];
  material: string;
  finish: string;
  installationDifficulty: 'Easy (Plug & Play)' | 'Moderate (30-60 mins)' | 'Professional Recommended';
  warranty: string;
  isFeatured?: boolean;
  specifications: ProductSpecification[];
  features: string[];
  reviews: ProductReview[];
  questions: ProductQA[];
  installationGuidePdfUrl?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedFitment?: Vehicle;
}

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minSpend?: number;
  description: string;
  expiryDate?: string;
}

export type OrderStatus = 'Pending' | 'Processing' | 'Quality Inspection' | 'Shipped' | 'In Transit' | 'Out for Delivery' | 'Delivered' | 'Cancelled';

export interface OrderTrackingStep {
  status: OrderStatus;
  date: string;
  location?: string;
  description: string;
  completed: boolean;
}

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  fittedVehicle?: string;
}

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: ShippingAddress;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  couponCode?: string;
  shippingFee: number;
  tax: number;
  total: number;
  paymentMethod: 'Credit Card (Stripe)' | 'PayPal' | 'Cash On Delivery' | 'Wire Transfer';
  paymentStatus: 'Paid' | 'Pending' | 'Refunded';
  orderStatus: OrderStatus;
  trackingNumber?: string;
  carrier?: string;
  estimatedDelivery?: string;
  trackingSteps: OrderTrackingStep[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'User' | 'Admin';
  avatarUrl?: string;
  savedVehicles: Vehicle[];
  savedAddresses: ShippingAddress[];
}

export interface FilterState {
  searchQuery: string;
  category: string;
  brand: string;
  minPrice: number;
  maxPrice: number;
  minRating: number;
  inStockOnly: boolean;
  onSaleOnly: boolean;
  filterByVehicle: boolean;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
}

export interface AdminActivityLog {
  id: string;
  timestamp: string;
  adminName: string;
  action: string;
  details: string;
  type: 'product' | 'order' | 'coupon' | 'review' | 'system';
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  authorRole: string;
  publishedDate: string;
  category: string;
  readTime: string;
  tags: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Fitment & Compatibility' | 'Shipping & Delivery' | 'Returns & Warranty' | 'Installation & Care' | 'Payments';
}
