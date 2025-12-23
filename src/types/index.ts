export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  sizes: {
    [key: string]: number; // size: stock
  };
  material?: string;
  occasions_of_use?: string[];
  size_guide?: {
    [key: string]: string; // size: measurements (e.g., "S": "90cm chest")
  };
  releaseDate?: any; // For drops
  isDrop?: boolean;
  createdAt: any;
}

export interface Message {
  id?: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: any;
  productId?: string;
}

export interface CartItem extends Product {
  selectedSize: string;
  quantity: number;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  addresses: Address[];
}

export interface Address {
  id: string;
  street: string;
  city: string;
  zipCode: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: any;
  shippingAddress: Address;
  paymentId?: string;
}

export type SupplyChainStatus = 'PRODUCING' | 'QUALITY_CHECK' | 'WAREHOUSE' | 'IN_TRANSIT' | 'STORE_READY';

export interface SupplyChainTracking {
  id: string;
  productId: string;
  productName: string;
  status: SupplyChainStatus;
  location: {
    lat: number;
    lng: number;
    name: string;
  };
  lastUpdate: any;
  estimatedArrival: any;
  history: {
    status: SupplyChainStatus;
    location: string;
    timestamp: any;
  }[];
}

